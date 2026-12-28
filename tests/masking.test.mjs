import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { transform } from "esbuild";

const source = readFileSync(new URL("../src/masking.ts", import.meta.url), "utf8");
const {code} = await transform(source, { loader: "ts", format: "esm" });
const { toggleSelection, editingRange } = await import("data:text/javascript," + encodeURIComponent(code));

for (const [text, masked] of [
  ["hello", "++hello++"],
  ["a\nb", "++a++\n++b++"],
  ["甲\n  \n乙\n", "++甲++\n  \n++乙++\n"],
  ["  **bold**  ", "  ++**bold**++  "],
  ["![[photo.png|95]]", "++![[photo.png|95]]++"],
]) {
  test("wrap and unwrap " + JSON.stringify(text), () => {
    assert.equal(toggleSelection(text), masked);
    assert.equal(toggleSelection(masked), text);
  });
}
test("mixed selection keeps existing masks", () => {
  assert.equal(toggleSelection("++a++\nb"), "++a++\n++b++");
});
test("avoid ambiguous nested delimiters", () => {
  assert.equal(toggleSelection("++a++ and ++b++"), null);
});
test("a caret on the same line cannot expose another mask", () => {
  for (const pos of [0,5,14,16]) assert.equal(editingRange([{head:pos}],5,14), false);
  assert.equal(editingRange([{head:0},{head:7}],5,14),true);
});

test("reject nested masking inside the surrounding line", () => {
  assert.equal(toggleSelection("SECRET", "++A ", " B++"), null);
  assert.equal(toggleSelection("secret", "C++ ", ""), null);
  assert.equal(toggleSelection("B", "++A++ ", ""), "++B++");
  assert.equal(toggleSelection("++A++", "", " ++B++"), "A");
  assert.equal(toggleSelection("secret", "+", "+"), null);
});
test("normalize an old two-line selection without mixing delimiters", () => {
  assert.equal(toggleSelection("++OLD\nNOTE++"), "++OLD++\n++NOTE++");
});

test("a literal C++ cannot swallow a following protected phrase", async () => {
  const constants = readFileSync(new URL("../src/constants.ts", import.meta.url), "utf8");
  const {code} = await transform(constants, {loader:"ts",format:"esm"});
  const masks = await import("data:text/javascript," + encodeURIComponent(code));
  const first = masks.maskSpans("++甲++\n\n++乙++");
  assert.deepEqual(first.next().value, {start: 0, end: 5});
  assert.deepEqual([...masks.maskSpans("😀 ++a++ ++b++")], [{start: 3, end: 8}, {start: 9, end: 14}]);
  assert.deepEqual(first.next().value, {start: 7, end: 12});
  assert.equal(first.next().done, true);
  for (const text of ["C++ and ++SECRET++", "C++\n++SECRET++", "++SECRET++ in C++",
    "C++: ++SECRET++", "C++ and ++SECRET++ in C++", "C++：++SECRET++", "C++17 ++SECRET++",
    "C++ / C++: ++SECRET++", "C++: ++SECRET++ (C++)", "C++，++SECRET++。"]) {
    assert.deepEqual(Array.from(masks.maskSpans(text), m => text.slice(m.start + 2, m.end - 2)), ["SECRET"], text);
  }
  for (const [text, expected] of [
    ["++C++", ["C"]], ["++ABC++", ["ABC"]],
    ["++C++ and ++ABC++", ["C", "ABC"]],
    ["++C++ C++: ++ABC++", ["C", "ABC"]],
    ["++C++ and ++ABC++ in C++", ["C", "ABC"]],
    ["编号 C++123++，姓名 ++Bob++", ["123", "Bob"]],
    ["C++隐私++和++更多++", ["隐私", "更多"]],
  ]) {
    assert.deepEqual(Array.from(masks.maskSpans(text), m => text.slice(m.start + 2, m.end - 2)), expected, text);
  }
});
