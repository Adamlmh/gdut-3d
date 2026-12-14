import * as T from "three";
export function campus(scene) {
  const map = document.createElement("canvas"),
    c = map.getContext("2d");
  map.width = 3600;
  map.height = 2700;
  c.scale(3, 3);
  c.lineJoin = c.lineCap = "round";
  let seed = 1995;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const rect = (x, z, w, d, color) => {
    c.fillStyle = color;
    c.fillRect(x - w / 2, z - d / 2, w, d);
  };
  function path(points, color, width = 0) {
    c.beginPath();
    for (const p of points) c.lineTo(...p);
    if (width) {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke();
    } else {
      c.fillStyle = color;
      c.fill();
    }
  }
  function oval(x, z, w, d, color, l = 0, r = Math.min(w, d) / 2) {
    c.beginPath();
    c.roundRect(x - w / 2, z - d / 2, w, d, r);
    if (l) {
      c.strokeStyle = color;
      c.lineWidth = l;
      c.stroke();
    } else {
      c.fillStyle = color;
      c.fill();
    }
  }
  const batches = new Map(),
    cube = new T.BoxGeometry(),
    crown = new T.DodecahedronGeometry(1),
    round = new T.CylinderGeometry(0.5, 0.5, 1, 32),
    obj = new T.Object3D();
  function add(g, x, y, z, w, h, d, col, angle = 0) {
    obj.position.set(x, y, z);
    obj.scale.set(w, h, d);
    obj.rotation.y = angle;
    obj.updateMatrix();
    if (!batches.has(g)) batches.set(g, []);
    batches.get(g).push([obj.matrix.clone(), new T.Color(col)]);
  }
  const box = (...args) => add(cube, ...args);
  const lawn = "#a8d487",
    water = "#64c9d5",
    stone = "#eee5d2",
    white = "#fff7e7",
    brick = "#c3654c",
    glass = "#467483";
  rect(600, 450, 1200, 900, "#c3dfb8");
  path(
    [
      [0, 810],
      [170, 785],
      [410, 850],
      [710, 844],
      [970, 775],
      [1200, 658],
      [1200, 900],
      [0, 900],
    ],
    water,
  );
  const boundary = [
    [117, 383],
    [300, 304],
    [470, 311],
    [634, 324],
    [830, 263],
    [1128, 570],
    [956, 699],
    [768, 780],
    [542, 765],
    [523, 518],
    [138, 493],
    [117, 383],
  ];
  path(boundary, lawn);
  path(
    [
      [30, 202],
      [69, 80],
      [178, 118],
      [352, 90],
      [298, 291],
      [100, 365],
    ],
    lawn,
  );
  path(
    [
      [465, 282],
      [521, 24],
      [665, 65],
      [827, 248],
      [645, 302],
    ],
    lawn,
  );
  function tree(x, z, s = 1) {
    let h = (4 + rand() * 4) * s;
    box(x, h * 0.36, z, 0.7, h * 0.72, 0.7, "#825e42");
    add(
      crown,
      x,
      h * 0.85,
      z,
      h * 0.56,
      h * (0.54 + rand() * 0.5),
      h * 0.56,
      ["#3e9762", "#72b349", "#499c54", "#8dbf43", "#328659", "#68ae55"][
        Math.floor(rand() * 6)
      ],
      rand() * 6,
    );
  }
  function grove(x, z, w, d, n) {
    for (let i = 0; i < n; i++)
      tree(x + rand() * w, z + rand() * d, 0.6 + rand() * 0.85);
  }
  for (const zone of [
    [8, 5, 463, 63, 530],
    [364, 90, 94, 179, 280],
    [143, 516, 332, 210, 900],
    [556, 635, 102, 89, 200],
    [534, 327, 75, 115, 125],
    [836, 22, 350, 215, 410],
    [43, 246, 128, 67, 120],
    [19, 536, 66, 207, 200],
    [993, 255, 179, 137, 160],
    [674, 560, 21, 62, 40],
  ])
    grove(...zone);
  function road(pts, w = 9, trees = true) {
    path(pts, "#f6f1dc", w + 5);
    path(pts, "#95a3a5", w);
    c.setLineDash([4, 5]);
    path(pts, "#fef9d7", 0.6);
    c.setLineDash([]);
    if (trees)
      for (let i = 1; i < pts.length; i++) {
        const [x, z] = pts[i - 1],
          dx = pts[i][0] - x,
          dz = pts[i][1] - z,
          len = Math.hypot(dx, dz);
        for (let t = 6; t < len - 5; t += 10)
          for (const s of [-1, 1]) {
            const a = s * (w / 2 + 4);
            tree(
              x + (t * dx - a * dz) / len,
              z + (t * dz + a * dx) / len,
              0.77,
            );
          }
      }
  }
  road(
    [
      [0, 428],
      [113, 369],
      [221, 319],
      [309, 293],
      [452, 292],
      [605, 306],
      [702, 297],
      [823, 250],
      [998, 145],
      [1200, 118],
    ],
    17,
  );
  road(
    [
      [0, 706],
      [250, 736],
      [465, 778],
      [635, 798],
      [769, 782],
      [898, 744],
      [1013, 677],
      [1145, 578],
      [1200, 545],
    ],
    16,
  );
  road(
    [
      [598, 0],
      [660, 58],
      [825, 249],
      [995, 427],
      [1145, 578],
    ],
    14,
  );
  road(
    [
      [0, 40],
      [74, 78],
      [179, 109],
      [302, 81],
      [351, 91],
      [429, 0],
    ],
    12,
  );
  road(
    [
      [73, 79],
      [36, 131],
      [23, 204],
      [38, 277],
      [111, 370],
      [137, 498],
      [110, 718],
    ],
    12,
  );
  road(
    [
      [469, 777],
      [522, 567],
      [513, 520],
      [475, 502],
      [235, 460],
      [138, 493],
    ],
    10,
  );
  road([
    [303, 290],
    [352, 91],
  ]);
  road([
    [459, 291],
    [489, 93],
    [525, 24],
    [661, 58],
  ]);
  for (const pts of [
    [
      [23, 203],
      [319, 203],
    ],
    [
      [191, 109],
      [192, 310],
    ],
    [
      [474, 201],
      [563, 201],
      [563, 277],
      [672, 277],
      [786, 252],
    ],
    [
      [564, 273],
      [564, 148],
      [723, 148],
    ],
    [
      [650, 149],
      [650, 278],
    ],
    [
      [622, 311],
      [622, 450],
      [491, 504],
    ],
    [
      [206, 338],
      [211, 462],
    ],
    [
      [300, 304],
      [300, 465],
    ],
    [
      [420, 307],
      [420, 487],
    ],
    [
      [503, 321],
      [503, 489],
    ],
    [
      [534, 749],
      [542, 659],
      [524, 490],
    ],
    [
      [620, 452],
      [978, 452],
    ],
    [
      [632, 345],
      [899, 345],
    ],
    [
      [884, 453],
      [884, 711],
      [827, 732],
    ],
    [
      [985, 431],
      [985, 694],
    ],
    [
      [760, 710],
      [930, 710],
      [1043, 620],
      [1043, 491],
    ],
  ])
    road(pts, 5);
  for (const z of [502, 538, 581, 621, 666])
    path(
      [
        [795, z],
        [1037, z],
      ],
      stone,
      6,
    );
  for (const x of [632, 690, 753, 811, 875, 906, 973])
    path(
      [
        [x, 349],
        [x, 451],
      ],
      stone,
      5,
    );
  const lake = [
    [618, 479],
    [634, 480],
    [642, 521],
    [677, 542],
    [703, 567],
    [717, 562],
    [711, 532],
    [722, 524],
    [754, 560],
    [758, 764],
    [724, 772],
    [713, 718],
    [667, 748],
    [623, 742],
    [589, 762],
    [551, 750],
    [546, 718],
    [561, 705],
    [579, 735],
    [628, 721],
    [645, 698],
    [661, 719],
    [674, 703],
    [664, 668],
    [681, 680],
    [671, 623],
    [699, 640],
    [692, 584],
    [673, 559],
    [632, 539],
    [618, 506],
    [618, 479],
  ];
  const shore = new T.CatmullRomCurve3(
    lake.slice(0, -1).map(([x, z]) => new T.Vector3(x, 0, z)),
    true,
  )
    .getPoints(320)
    .map((v) => [v.x, v.z]);
  path(shore, "#f7e2be", 10);
  path(shore, water, 3);
  path(shore, water);
  for (let i = 0; i < 135; i++)
    rect(
      706 + rand() * 45,
      579 + rand() * 122,
      2 + rand() * 6,
      0.65,
      "#abebee",
    );
  path(
    [
      [544, 525],
      [597, 549],
      [611, 590],
      [590, 653],
      [621, 691],
      [578, 727],
    ],
    stone,
    4,
  );
  path(
    [
      [636, 539],
      [572, 583],
      [567, 631],
      [652, 662],
      [682, 609],
    ],
    stone,
    3,
  );
  path(
    [
      [757, 716],
      [708, 723],
      [667, 741],
    ],
    stone,
    6,
  );
  for (const z of [287, 303, 319]) box(192, 4, z, 7, 2, 18, stone, 0.24);
  box(622, 5, 306, 7, 2, 47, white);
  const pois = [];
  function pin(name, x, z, h, kind = 0, rank = 1, alias = "") {
    pois.push({ name, x, z, h, kind, rank, alias });
  }
  function block(x, z, w, d, n, accent = brick) {
    let h = n * 3.2;
    rect(x, z, w + 5, d + 5, stone);
    rect(x, z, w, d, "#ccad98");
    box(x, h / 2, z, w, h, d, glass);
    for (let i = 0; i < n; i++)
      box(
        x,
        i * 3.2 + 0.75,
        z,
        w + 0.7,
        1.45,
        d + 0.7,
        i % 3 === 0 ? accent : white,
      );
    for (let a = -w / 2 + 1; a < w / 2; a += 5)
      box(x + a, h / 2, z, 0.65, h, d + 1, white);
    for (const f of [-1, 1])
      box(x + f * (w / 2 - 0.8), h / 2, z, 2, h, d + 1, accent);
    box(x, h, z, w + 1, 1, d + 1, white);
    box(x, h + 0.55, z, w - 1, 0.25, d - 1, "#c7ccc5");
    box(x + w * 0.23, h + 1.5, z, w * 0.18, 2, d * 0.54, white);
  }
  rect(785, 537, 39, 389, stone);
  for (let z = 357; z < 707; z += 9)
    for (const x of [770, 799]) tree(x, z, 0.87);
  for (let z = 515; z < 700; z += 18) rect(785, z, 8, 12, "#83b962");
  for (let r = 4; r < 37; r += 6) oval(785, 486, r, r, "#d1b795", 1);
  rect(703, 492, 112, 55, stone);
  for (let i = 0; i < 8; i++)
    for (const z of [469, 514]) tree(720 + i * 5, z, 0.62);
  for (let i = 0; i < 12; i++) tree(649, 464 + i * 4, 0.65);
  for (let i = 0; i < 8; i++)
    for (const x of [732, 748]) rect(x, 474 + i * 5, 9, 3, "#d9c8ae");
  for (let i = 0; i < 14; i++) tree(618 + i * 4, 551 + i * 2, 0.8);
  grove(585, 478, 25, 51, 27);
  grove(631, 570, 43, 37, 40);
  grove(552, 656, 64, 44, 70);
  grove(701, 321, 43, 16, 21);
  grove(298, 236, 12, 30, 9);
  for (let i = 0; i < 18; i++) tree(340 + i * 4, 480 + i * 0.18, 0.7);
  for (let i = 0; i < 3; i++)
    box(686, 2 + i * 2, 493, 58 - i * 2, 2, 56 - i * 2, white);
  for (let i = 0; i < 8; i++)
    box(716 + i, 4 - i * 0.5, 493, 2, 8 - i, 26, white);
  box(686, 3, 493, 54, 6, 51, "#dad7c8");
  box(686, 11, 518, 16, 9, 3, glass);
  box(686, 16, 520, 22, 1, 7, white);
  for (let i = -2; i <= 2; i++) box(686 + i * 4, 11, 522, 0.7, 9, 0.7, white);
  for (let i = 0; i < 6; i++) box(686, i * 0.5, 527 - i, 20, i + 1, 1.1, stone);
  for (const x of [667, 705]) block(x, 493, 11, 41, 9, "#dfac7f");
  for (const z of [476, 510]) block(686, z, 31, 10, 9, "#e4c3a0");
  for (let i = 0; i < 7; i++) box(671 + i * 5, 16, 516, 1, 31, 1.5, white);
  box(686, 29.5, 493, 26, 1, 26, "#84abb7");
  for (let i = -2; i <= 2; i++)
    box(686 + i * 5, 30.2, 493, 0.6, 0.6, 25, white);
  pin("图书馆", 686, 493, 31, 0, 0, "图书中心");
  pin("团结湖", 728, 592, 0, 3, 0, "人工湖");
  pin("工大广场", 784, 736, 2, 0, 0, "正门 南门");
  for (const x of [770, 798]) {
    box(x, 5, 722, 5, 10, 6, brick);
    box(x, 10, 722, 12, 1, 8, white);
  }
  box(784, 9, 722, 37, 2, 4, brick);
  for (const [i, z] of [687, 645].entries()) {
    block(742, z, 34, 14, i ? 11 : 9, "#ead2b1");
    block(725, z, 8, 24, 5);
    pin(i ? "综合楼" : "行政楼", 740, z, 35);
  }
  const nums = "一二三四五六七八九十";
  function pair(x, z, w, n, col) {
    for (const f of [-1, 1]) {
      block(x, z + f * 8, w, 9, n, col);
      box(x, 4, z + f * 8, w + 3, 1, 11, white);
    }
    for (const f of [-1, 1])
      box(x + f * (w / 2 - 4), n * 1.4, z, 5, n * 2.8, 9, "#bacacc");
  }
  for (let i = 0; i < 4; i++) {
    let x = [867, 855, 725, 660][i],
      z = i === 1 || i === 3 ? 364 : 415;
    pair(x, z, i < 2 ? 88 : 49, 6, brick);
    pin(
      "教学" + nums[i] + "号楼",
      x,
      z,
      20,
      0,
      i === 0 ? 0 : 1,
      "教" + nums[i] + " 教" + (i + 1) + " 教学区",
    );
  }
  for (let i = 0; i < 8; i++) {
    let x = i < 4 ? 844 : 939,
      z = 645 - (i % 4) * 42 - (i >= 4 ? 42 : 0);
    pair(x, z, 69, 7, i < 4 ? "#d38a63" : "#dfae84");
    pin(
      (i < 4 ? "工学" : "实验") + nums[i % 4] + "号楼",
      x,
      z,
      23,
      0,
      i === 2 || i === 5 ? 0 : 1,
      (i < 4 ? "工" : "实") + nums[i % 4],
    );
  }
  for (let i = 0; i < 3; i++) {
    block(1016, 602 - i * 44, 32, 16, 6);
    pin("建筑" + nums[i] + "号楼", 1016, 602 - i * 44, 20);
  }
  block(935, 645, 57, 20, 6);
  pin("科技馆", 935, 645, 20);
  for (let i = 0; i < 2; i++) {
    block(784, 397 - i * 30, 22, 14, 8);
    pin(nums[i] + "号大教室", 784, 397 - i * 30, 26);
  }
  block(830, 305, 36, 21, 6);
  pin("学术交流中心", 830, 305, 20);
  block(575, 374, 45, 25, 5);
  add(round, 583, 10, 382, 34, 20, 34, white);
  pin("文化活动中心", 575, 374, 20);
  pin("北门", 771, 318, 3);
  for (const [x, z, count, start, w] of [
    [685, 259, 5, 1, 42],
    [745, 239, 3, 6, 45],
    [606, 259, 3, 9, 65],
    [525, 182, 3, 12, 54],
  ]) {
    for (let i = 0; i < count; i++) {
      block(x, z - i * 23, w, 11, 7, "#d58762");
      pin("东" + (start + i) + "栋", x, z - i * 23, 23, 2, 2, "东区宿舍");
    }
  }
  for (const [x, z, count, start] of [
    [291, 185, 4, 1],
    [226, 238, 6, 5],
    [136, 182, 3, 11],
    [76, 187, 3, 14],
  ])
    for (let i = 0; i < count; i++) {
      block(x, z - i * 22, 46, 10, 7, "#dca478");
      pin("西" + (start + i) + "栋", x, z - i * 22, 23, 2, 2, "西区宿舍");
    }
  for (const [i, [x, z]] of [
    [675, 123],
    [528, 231],
    [283, 229],
    [65, 225],
  ].entries()) {
    block(x, z, 33, 22, 4);
    pin("第" + nums[i] + "食堂", x, z, 14, 2, 1, "饭堂");
  }
  pin("东区生活区", 638, 216, 22, 2, 0, "东区宿舍");
  pin("西区生活区", 179, 172, 22, 2, 0, "西区宿舍");
  function field(x, z, w, d) {
    oval(x, z, w, d, "#d76d50");
    for (let a = 2; a < 13; a += 2) oval(x, z, w - a, d - a, "#ffdbbf", 0.45);
    rect(x, z, w - 16, d - 32, "#4eb471");
    for (let i = 0; i < 5; i++)
      rect(x, z + ((i - 2) * (d - 32)) / 5, w - 16, (d - 32) / 10, "#68bf75");
    c.strokeStyle = "white";
    c.lineWidth = 0.7;
    c.strokeRect(x - w / 2 + 9, z - d / 2 + 17, w - 18, d - 34);
    rect(x, z, w - 18, 0.7, "white");
    oval(x, z, 10, 10, "white", 0.7);
    for (let s of [-1, 1])
      c.strokeRect(x - 8, z + s * (d / 2 - 17), 16, -s * 6);
  }
  field(468, 373, 60, 98);
  field(169, 420, 58, 94);
  field(571, 581, 54, 91);
  for (let i = 0; i < 6; i++)
    box(428 + i, 6 - i * 0.9, 372, 1.2, 12 - i * 1.8, 57, "#e4ddd2");
  box(426, 15, 372, 12, 1, 61, white);
  for (let z = 345; z < 402; z += 9) box(422, 8, z, 1, 16, 1, white);
  pin("东区田径场", 468, 373, 2, 1, 0, "操场 足球场");
  pin("西区田径场", 169, 420, 2, 1, 0, "操场");
  pin("南区田径场", 571, 581, 2, 1, 1, "操场");
  for (const [x, z, n, m] of [
    [317, 431, 6, 2],
    [431, 442, 4, 2],
    [224, 405, 4, 2],
    [581, 107, 3, 1],
  ]) {
    for (let i = 0; i < n; i++)
      for (let j = 0; j < m; j++) {
        let a = x + i * 16,
          b = z + j * 25;
        rect(a, b, 15, 24, "#499c99");
        rect(a, b, 13, 22, "#e59868");
        c.strokeRect(a - 6, b - 10, 12, 20);
        rect(a, b, 12, 0.5, white);
        oval(a, b, 5, 5, white, 0.45);
      }
  }
  rect(393, 397, 44, 31, stone);
  for (let i = 0; i < 9; i++) rect(375 + i * 4.5, 397, 4, 27, "#4abce1");
  pin("游泳池", 393, 397, 1, 1);
  block(360, 350, 49, 45, 4, "#8fadb4");
  for (let i = -6; i <= 6; i++)
    box(360 + i * 4, 19 - i * i * 0.14, 350, 4.2, 7, 49, white);
  pin("体育馆", 360, 350, 23, 1, 0, "体育中心");
  box(600, -6.1, 450, 1200, 12, 900, "#91b89a");
  box(600, -13, 450, 1197, 3, 897, "#739883");
  const texture = new T.CanvasTexture(map);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  const ground = new T.Mesh(
    new T.PlaneGeometry(1200, 900),
    new T.MeshLambertMaterial({ map: texture }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(600, 0, 450);
  ground.receiveShadow = true;
  scene.add(ground);
  for (const [geometry, items] of batches) {
    const mesh = new T.InstancedMesh(
      geometry,
      new T.MeshLambertMaterial({ flatShading: true }),
      items.length,
    );
    items.forEach(([matrix, color], i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, color);
    });
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
  }
  return { map, pois };
}
