import { describe, expect, test } from "vitest";
import { parseRecurrenceRule } from "../../../src/recurrence/RecurrenceParser.js";

// An interval is what Swift's `Int(String)` accepts: up to 9223372036854775807, leading
// zeros allowed. `Number()` alone would take larger values as imprecise floats.
describe("parseRecurrenceRule interval range", () => {
  test("accepts Int.max", () => {
    expect(parseRecurrenceRule("every 9223372036854775807 days")?.frequency).toBe("daily");
  });

  test("accepts Int.max behind leading zeros", () => {
    expect(parseRecurrenceRule("every 0009223372036854775807 days")?.frequency).toBe("daily");
  });

  test("rejects one past Int.max", () => {
    expect(parseRecurrenceRule("every 9223372036854775808 days")).toBeNull();
  });

  test("rejects a twenty-digit interval", () => {
    expect(parseRecurrenceRule("every 99999999999999999999 days")).toBeNull();
  });
});
