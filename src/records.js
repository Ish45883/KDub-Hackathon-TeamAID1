"use strict";

function getRecord(records, householdId, testType) {
  if (!Array.isArray(records)) {
    return null;
  }

  return records.find(
    (record) =>
      record?.household_id === householdId && record?.test_type === testType
  ) ?? null;
}

function hasRecordedResult(record) {
  return (
    record?.status === "recorded" &&
    typeof record.result_text === "string" &&
    record.result_text.length > 0
  );
}

module.exports = { getRecord, hasRecordedResult };
