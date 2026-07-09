import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const html = fs.readFileSync("index.html", "utf8");
const css = fs.readFileSync("styles.css", "utf8");

test("site representa a empresa pesquisada", () => {
  assert.match(html, /Barbearia Fagner Barber/i);
  assert.doesNotMatch(html, /Nexus Ponta Grossa|Dashboard|Registros|Insights/i);
  assert.match(html, /hero-media/);
  assert.match(html, /Mapa de/);
  assert.match(html, /meta name="description"/);
});

test("site e responsivo e possui identidade", () => {
  assert.match(css, /@media \(max-width: 800px\)/);
  assert.match(css, /--primary:/);
  assert.match(css, /--accent:/);
  assert.match(html, /brand-(?:logo|wordmark)/);
});
