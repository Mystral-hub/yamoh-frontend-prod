import { describe, expect, it } from "vitest";
import { isAtLeast21, maximumDateOfBirth } from "./age";

describe("age validation", () => {
  const currentDate = new Date(2026, 11, 1, 12);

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

  it("uses the local calendar day at the 21-year boundary", () => {
    class LocalBoundaryDate extends Date {
      override getFullYear() {
        return 2026;
      }

      override getMonth() {
        return 11;
      }

      override getDate() {
        return 10;
      }
    }

    const localDate = new LocalBoundaryDate("2026-12-09T23:30:00.000Z");
    expect(maximumDateOfBirth(localDate)).toBe("2005-12-10");
    expect(isAtLeast21("2005-12-10", localDate)).toBe(true);
  });
});
