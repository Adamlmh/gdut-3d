import { chromium } from "playwright";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 1300, height: 800 },
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (err) => errors.push(err));
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text());
  });
  await p.goto(
    process.argv[2] || new URL("docs/index.html", import.meta.url).href,
  );
  await p.waitForSelector("#pins button:visible", { timeout: 15000 });
  async function shot(name) {
    await p.waitForTimeout(600);
    await p.screenshot({ path: "/tmp/gdut-" + name + ".jpg", quality: 85 });
  }
  console.log("Places:", await p.locator("#pins button").count());
  await shot("wide");
  await p.fill("input", "图书馆");
  await p.press("input", "Enter");
  await p.waitForSelector("#pins .active:visible");
  await shot("library");
  await p.click("#home");
  await p.setViewportSize({ width: 390, height: 844 });
  await shot("phone");
  await p.click("nav button:last-child");
  await p.waitForSelector("text=停止漫游");
  await p.click("nav button:last-child");
  await p.click("#mini");
  await p.click("#mini canvas");
  await p.click("#labels");
  if (await p.isVisible("#pins")) throw Error("labels still visible");
  if (errors.length) throw errors[0];
  console.log("OK");
} finally {
  await b.close();
}
