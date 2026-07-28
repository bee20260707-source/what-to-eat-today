import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("exports the lunch decision tool as a static page", async () => {
  const html = await readFile(new URL("../out/index.html", import.meta.url), "utf8");

  assert.match(html, /<title>今日食乜｜今天中午吃什么<\/title>/i);
  assert.match(html, /今天中午/);
  assert.match(html, /替我拍板/);
  assert.match(html, /少油、少盐、不过酸甜/);
  assert.match(html, /点外卖/);
  assert.match(html, /自己做/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Starter Project/i);
});
