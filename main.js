import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import {
  createIcons,
  Search,
  MapPin,
  Scan,
  Focus,
  Maximize,
  Plus,
  Minus,
  Expand,
  Building2,
  Landmark,
  Volleyball,
  Play,
  Waves,
  Pause,
} from "lucide";
import { campus } from "./model.js";
const $ = (s) => document.querySelector(s),
  world = $("#world"),
  loading = $("#loading");
loading.textContent = "如无法加载，请使用支持 WebGL 2 的浏览器并开启硬件加速";
const renderer = new T.WebGLRenderer({ canvas: world, antialias: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 3500);
scene.background = new T.Color("#d5e8da");
scene.add(new T.HemisphereLight(0xfffaff, 0xb8dacb, 1.72));
const sun = new T.DirectionalLight(0xfff2da, 2.05);
sun.position.set(260, 480, 710);
sun.target.position.set(600, 0, 450);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -750,
  right: 750,
  top: 750,
  bottom: -750,
  near: 1,
  far: 1600,
});
sun.shadow.mapSize.set(4096, 4096);
sun.shadow.normalBias = 0.45;
sun.shadow.bias = -0.00012;
scene.add(sun, sun.target);
const { map, pois } = campus(scene);
const controls = new OrbitControls(camera, world);
controls.maxPolarAngle = 1.34;
controls.minPolarAngle = 0.03;
controls.screenSpacePanning = false;
controls.touches.ONE = T.TOUCH.PAN;
controls.touches.TWO = T.TOUCH.DOLLY_ROTATE;
controls.mouseButtons.LEFT = T.MOUSE.ROTATE;
controls.mouseButtons.RIGHT = T.MOUSE.PAN;
controls.minZoom = 0.00065;
controls.maxZoom = 0.015;
const mini = $("#mini"),
  mc = $("#mini canvas"),
  ctx = mc.getContext("2d"),
  nav = [...document.querySelectorAll("nav button")],
  results = $("#results"),
  input = $("input");
mc.width = 1200;
mc.height = 900;
let dirty = true,
  animation,
  selected,
  touring = false,
  last = 0,
  step = 0;
const views = [
  [581, 407, 822, 0.32, 0.88],
  [800, 510, 540, 0.42, 1],
  [368, 388, 495, -0.44, 0.86],
  [444, 180, 732, 0.1, 0.91],
];
function size() {
  const aspect = innerWidth / innerHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight, false);
  const w = Math.max(0.75, Math.min(aspect, 1.75));
  camera.left = -w / 2;
  camera.right = w / 2;
  camera.top = w / aspect / 2;
  camera.bottom = -camera.top;
  camera.updateProjectionMatrix();
  dirty = true;
}
size();
addEventListener("resize", size);
function pose([x, z, span, yaw, pitch]) {
  controls.target.set(x, 0, z);
  camera.position.setFromSphericalCoords(1450, pitch, yaw).add(controls.target);
  camera.zoom = 1 / span;
  camera.updateProjectionMatrix();
  controls.update();
  dirty = true;
}
function state() {
  return [
    controls.target.x,
    controls.target.z,
    1 / camera.zoom,
    controls.getAzimuthalAngle(),
    controls.getPolarAngle(),
  ];
}
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function fly(to, duration = 950) {
  let from = state();
  from[3] =
    to[3] + Math.atan2(Math.sin(from[3] - to[3]), Math.cos(from[3] - to[3]));
  animation = {
    from,
    to,
    start: performance.now(),
    duration: reduced.matches ? 1 : duration,
  };
}
function active(i) {
  nav.forEach((b, j) => b.setAttribute("aria-pressed", i === j));
}
const icons = {
  Search,
  MapPin,
  Scan,
  Focus,
  Maximize,
  Plus,
  Minus,
  Expand,
  Building2,
  Landmark,
  Volleyball,
  Play,
  Waves,
  Pause,
};
function stop() {
  animation = null;
  if (touring) {
    touring = false;
    nav[4].innerHTML = '<i data-lucide="play"></i>自动漫游';
    createIcons({ icons });
    active(-1);
  }
}
function view(i) {
  input.value = "";
  stop();
  active(i);
  selected = null;
  fly(views[i]);
}
function focus(p) {
  stop();
  active(-1);
  selected = p;
  $("#pins").hidden = false;
  $("#labels").setAttribute("aria-pressed", true);
  fly([p.x, p.z, 210, 0.48, 1.06]);
  results.hidden = true;
  input.blur();
}
const route = [
  "工大广场",
  "团结湖",
  "图书馆",
  "教学一号楼",
  "东区生活区",
  "体育馆",
  "西区生活区",
].map((name) => pois.find((p) => p.name === name));
nav.forEach(
  (b, i) =>
    (b.onclick = () => {
      if (i < 4) return view(i);
      if (touring) return stop();
      input.value = "";
      $("#pins").hidden = false;
      $("#labels").setAttribute("aria-pressed", true);
      touring = true;
      active(4);
      step = 0;
      last = -Infinity;
      b.innerHTML = '<i data-lucide="pause"></i>停止漫游';
      createIcons({ icons });
    }),
);
controls.addEventListener("start", () => {
  stop();
  active(-1);
});
controls.addEventListener("change", () => {
  dirty = true;
});
$("#home").onclick = () => view(0);
$("#north").onclick = () => {
  stop();
  let s = state();
  s[3] = 0;
  fly(s);
};
$("#labels").onclick = (e) => {
  const el = $("#pins");
  el.hidden = !el.hidden;
  e.currentTarget.setAttribute("aria-pressed", !el.hidden);
  dirty = true;
};
$("#full").hidden = !document.fullscreenEnabled;
$("#full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen();
for (const [id, k] of [
  ["plus", 0.72],
  ["minus", 1.38],
])
  $("#" + id).onclick = () => {
    stop();
    let s = state();
    s[2] = T.MathUtils.clamp(s[2] * k, 67, 1530);
    fly(s, 280);
  };
mini.onclick = (e) => {
  if (mini.classList.toggle("open")) {
    mini.setAttribute("aria-label", "点击地图定位");
    return;
  }
  mini.setAttribute("aria-label", "展开校园地图");
  if (e.target !== mc) return;
  const r = mc.getBoundingClientRect();
  stop();
  active(-1);
  selected = null;
  fly([
    ((e.clientX - r.left) / r.width) * 1200,
    ((e.clientY - r.top) / r.height) * 900,
    350,
    0,
    0.66,
  ]);
};
function search() {
  results.replaceChildren();
  let q = input.value.trim();
  const list = q ? pois.filter((p) => (p.name + p.alias).includes(q)) : route;
  for (const p of list) {
    const b = document.createElement("button");
    b.textContent = p.name;
    b.onclick = () => {
      input.value = p.name;
      focus(p);
    };
    results.append(b);
  }
  if (!list.length) results.textContent = "未找到地点，试试“图书馆”";
  results.hidden = false;
}
input.onfocus = input.oninput = search;
input.onkeydown = (e) => {
  if (e.key === "Enter") results.querySelector("button")?.click();
};
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest(".search")) results.hidden = true;
  if (!mini.contains(e.target)) mini.classList.remove("open");
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    results.hidden = true;
    mini.classList.remove("open");
    stop();
    input.blur();
  }
});
pois.sort((a, b) => a.rank - b.rank);
for (const p of pois) {
  let b = (p.el = document.createElement("button"));
  b.style.setProperty(
    "--pin",
    ["#ba3042", "#db731b", "#7653ad", "#038da7"][p.kind],
  );
  b.innerHTML =
    '<i data-lucide="' +
    ["landmark", "volleyball", "building-2", "waves"][p.kind] +
    '"></i>' +
    p.name;
  b.onclick = () => focus(p);
  $("#pins").append(b);
}
createIcons({ icons });
const vec = new T.Vector3();
function render() {
  renderer.render(scene, camera);
  const [x, z, span, yaw, pitch] = state();
  $("#north").style.transform = "rotate(" + -yaw + "rad)";
  ctx.drawImage(map, 0, 0, 1200, 900);
  for (const p of pois.filter((p) => !p.rank)) {
    ctx.fillStyle = "#b5253d";
    ctx.beginPath();
    ctx.arc(p.x, p.z, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.save();
  ctx.translate(x, z);
  ctx.rotate(-yaw);
  ctx.strokeStyle = "#b51e3a";
  ctx.lineWidth = 9;
  ctx.fillStyle = "#ffffff40";
  const w = camera.right * span * 0.65,
    h = (camera.top * span * 0.65) / Math.cos(pitch);
  ctx.fillRect(-w, -h, w * 2, h * 2);
  ctx.strokeRect(-w, -h, w * 2, h * 2);
  ctx.restore();
  if ($("#pins").hidden) return;
  const spots = [];
  for (const p of selected
    ? [selected, ...pois.filter((v) => v !== selected)]
    : pois) {
    let b = p.el;
    b.hidden = true;
    if (
      p !== selected &&
      ((p.rank === 1 && span > 650) || (p.rank === 2 && span > 310))
    )
      continue;
    vec.set(p.x, p.h, p.z).project(camera);
    let u = ((vec.x + 1) * innerWidth) / 2,
      v = ((1 - vec.y) * innerHeight) / 2 - 20;
    if (
      u < 55 ||
      u > innerWidth - 54 ||
      v < 65 ||
      v > innerHeight - 104 ||
      (v < 120 && u < 490) ||
      (u > innerWidth - 114 && Math.abs(v - innerHeight / 2) < 174) ||
      spots.some(([a, b]) => Math.abs(u - a) < 113 && Math.abs(v - b) < 54)
    )
      continue;
    spots.push([u, v]);
    b.hidden = false;
    b.classList.toggle("active", selected === p);
    b.style.left = u + "px";
    b.style.top = v + "px";
  }
}
function frame(now) {
  if (touring && now - last > 5200) {
    last = now;
    selected = route[step++ % route.length];
    fly([selected.x, selected.z, 310, step * 0.74, 1.04], 3200);
  }
  if (animation) {
    const { from, to, start, duration } = animation,
      t = T.MathUtils.clamp((now - start) / duration, 0, 1);
    pose(from.map((a, i) => T.MathUtils.lerp(a, to[i], t * t * (3 - 2 * t))));
    if (t === 1) animation = null;
  }
  if (dirty) {
    render();
    dirty = false;
  }
  requestAnimationFrame(frame);
}
pose(views[0]);
frame(performance.now());
loading.remove();
