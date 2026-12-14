import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
const html = read("dist/index.html")
  .replace(
    /<script type="module" crossorigin src="\.\/([^"]+)"><\/script>/,
    (_, file) =>
      '<script type="module">' +
      read("dist/" + file).replaceAll("</script>", "<\\/script>") +
      "</script>",
  )
  .replace(
    /<link rel="stylesheet" crossorigin href="\.\/([^"]+)">/,
    (_, file) => "<style>" + read("dist/" + file) + "</style>",
  );
if (html.includes("./assets/")) throw new Error("Incomplete bundle");
mkdirSync(new URL("docs/", import.meta.url), { recursive: true });
const licenses = ["three", "lucide"]
  .map((pkg) => read("node_modules/" + pkg + "/LICENSE"))
  .join("\n");
writeFileSync(
  new URL("docs/index.html", import.meta.url),
  html + "\n<!--\n" + licenses + "\n-->",
);
