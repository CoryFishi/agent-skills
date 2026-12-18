import assert from "node:assert/strict";
import { test } from "node:test";
import { commentsIn } from "./collect.mjs";

const C = { line: ["//"], block: [["/*", "*/"]] };
const HASH = { line: ["#"], block: [] };
const brief = (source, syntax) =>
  commentsIn(source, syntax).map(({ first, last, text }) => [first, last, text]);

test("joins adjacent line comments and keeps trailing ones apart", () => {
  assert.deepEqual(brief("// a\n// b\nx(); // c\n// d\n\n// e", C), [
    [1, 2, "// a // b"],
    [3, 3, "// c"],
    [4, 4, "// d"],
    [6, 6, "// e"],
  ]);
});

test("reads block comments over lines, and code after them", () => {
  assert.deepEqual(brief("/* a\n * b\n */ x(); // c\n/* d */ y();", C), [
    [1, 3, "/* a * b */"],
    [3, 3, "// c"],
    [4, 4, "/* d */"],
  ]);
});

test("ignores openers in strings and addresses", () => {
  assert.deepEqual(brief(`a("// no"); b('\\'// no'); // yes\nhttps://x.test`, C), [[1, 1, "// yes"]]);
  assert.deepEqual(brief(`#!/bin/sh\necho "# no" $# a#b # yes`, HASH), [[2, 2, "# yes"]]);
});

test("a lone quote, as in a Rust lifetime, hides nothing after it", () => {
  assert.deepEqual(brief("fn f(x: &'a str) {} // yes", C), [[1, 1, "// yes"]]);
});

test("lists code that silences a linter", () => {
  const found = commentsIn("#[allow(dead_code)]\nfn f() {}\n// #[allow(x)]", C);
  assert.deepEqual(found.map(({ first, suppression }) => [first, suppression]), [[1, true], [3, undefined]]);
});
