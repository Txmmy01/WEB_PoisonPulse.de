import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const js = await readFile(new URL("../src/main.js", import.meta.url), "utf8");

test("HTML IDs are unique", () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size, "Duplicate id attribute found");
});

test("every static JavaScript ID selector exists in the HTML", () => {
  const selectors = [
    ...js.matchAll(/(?:querySelector|getElementById)\("#([A-Za-z0-9_-]+)"\)/g)
  ].map((match) => match[1]);
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  const missing = [...new Set(selectors)].filter((id) => !ids.has(id));
  assert.deepEqual(missing, [], `Missing HTML IDs: ${missing.join(", ")}`);
});

test("all internal page links point to an existing page section", () => {
  const routes = [...html.matchAll(/data-page(?:-link)?="([^"]+)"/g)].map((match) => match[1]);
  const pageIds = new Set(
    [...html.matchAll(/<section\b[^>]*\bid="page-([^"]+)"/g)].map((match) => match[1])
  );
  const missing = [...new Set(routes)].filter((route) => !pageIds.has(route));
  assert.deepEqual(missing, [], `Routes without page sections: ${missing.join(", ")}`);
});

test("auth form is explicitly non-networked until a backend exists", () => {
  assert.match(js, /event\.preventDefault\(\)/);
  assert.match(js, /nicht mit einem Backend verbunden/);
  assert.doesNotMatch(js, /fetch\s*\(/);
});
