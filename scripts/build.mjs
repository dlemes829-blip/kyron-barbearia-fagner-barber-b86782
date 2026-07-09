import fs from "node:fs/promises";
await fs.rm("dist", { recursive: true, force: true });
await fs.mkdir("dist", { recursive: true });
for (const file of ["index.html", "styles.css", "script.js"]) {
  await fs.copyFile(file, "dist/" + file);
}
console.log("Site institucional exportado em dist/");
