import test from "node:test";
import assert from "node:assert/strict";
import { compressOutput } from "./tokrim.js";

test("preserves short outputs unchanged", () => {
  const shortText = "Test run: 5 passed, 0 failed.";
  const res = compressOutput(shortText);
  assert.equal(res.compressed, shortText);
  assert.equal(res.reductionPct, "0%");
});

test("compresses huge repetitive outputs while retaining errors", () => {
  const lines = ["Starting test suite..."];
  for (let i = 0; i < 500; i++) {
    lines.push(`Downloading dependency chunk ${i} [${Math.floor(i / 5)}%]`);
  }
  lines.push("AssertionError: expected 'valid' to equal 'invalid'");
  lines.push("at testRunner (/app/test.js:42:15)");
  for (let i = 0; i < 200; i++) {
    lines.push(`Progress: processing record ${i}`);
  }
  lines.push("Ran 1 test. 1 failed.");

  const hugeLog = lines.join("\n");
  const res = compressOutput(hugeLog, { maxChars: 2000 });

  assert.ok(res.originalChars > 15000);
  assert.ok(res.compressedChars < 3000);
  assert.ok(res.compressed.includes("AssertionError"));
  assert.ok(res.compressed.includes("Ran 1 test. 1 failed."));
  assert.ok(res.compressed.includes("omitted"));
  assert.ok(parseInt(res.reductionPct, 10) > 70);
});
