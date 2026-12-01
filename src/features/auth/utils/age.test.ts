import { describe, expect, it } from "vitest";
import { isAtLeast21, maximumDateOfBirth } from "./age";

describe("age validation", () => {
  const currentDate = new Date("2026-12-01T12:00:00.000Z");

  it("accepts a user on their 21st birthday", () => {
    expect(isAtLeast21("2005-12-01", currentDate)).toBe(true);
  });

  it("rejects a user one day before their 21st birthday", () => {
    expect(isAtLeast21("2005-12-02", currentDate)).toBe(false);
  });

  it("rejects invalid calendar dates", () => {
    expect(isAtLeast21("2005-02-29", currentDate)).toBe(false);
  });

  it("calculates the latest allowed date of birth", () => {
    expect(maximumDateOfBirth(currentDate)).toBe("2005-12-01");
  });
});
