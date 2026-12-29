import { test } from "node:test";
import assert from "node:assert/strict";
import { pickLang, TEXT } from "../src/lang.mjs";
import { render, summarize } from "../src/report.mjs";

test("picks the language", () => {
  assert.equal(pickLang(undefined, { LANG: "pt_BR.UTF-8" }), "pt");
  assert.equal(pickLang(undefined, { LANG: "fr_FR" }), "en");
  assert.equal(pickLang("en", { LANG: "pt_BR" }), "en");
});

test("both languages have the same texts", () => {
  assert.deepEqual(Object.keys(TEXT.pt), Object.keys(TEXT.en));
});

test("renders in Portuguese", () => {
  const empty = { mcp: new Map(), skill: new Map(), agent: new Map() };
  const summary = summarize({ mcp: ["x"], plugins: [], skills: [] }, empty);
  assert.match(render(summary, { days: 30, project: "p", files: 1, problems: [], lang: "pt" }), /PARADO\s+0x\s+x/);
});
