"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const sample = require("../data/sample-records.json");
const { getRecord, hasRecordedResult } = require("../src/records.js");

test("finds a sample record by household and test type", () => {
  assert.equal(
    getRecord(sample.records, "sample-household", "bacteria"),
    sample.records[0]
  );
});

test("returns null when the record or records collection is absent", () => {
  assert.equal(getRecord(sample.records, "other-household", "bacteria"), null);
  assert.equal(getRecord(null, "sample-household", "bacteria"), null);
});

test("only recognizes a recorded result with original result text", () => {
  assert.equal(hasRecordedResult(sample.records[0]), true);
  assert.equal(hasRecordedResult(sample.records[1]), false);
  assert.equal(
    hasRecordedResult({ status: "recorded", result_text: null }),
    false
  );
  assert.equal(hasRecordedResult(null), false);
});
