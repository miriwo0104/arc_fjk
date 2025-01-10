import { describe, it } from "vitest";
import { formatPayment, formatSalary } from "~/utils/formatSalary";

describe("formatSalary", () => {
  it("handles standard cases correctly", () => {
    expect(formatSalary(250000)).toBe("25万");
    expect(formatSalary(300400)).toBe("30万");
    expect(formatSalary(404000)).toBe("40.4万");
    expect(formatSalary(225900)).toBe("22.5万");
  });

  it("handles numbers below 10万", () => {
    expect(formatSalary(50000)).toBe("5万");
    expect(formatSalary(54300)).toBe("5.4万");
  });

  it("rounds down correctly at hundreds place", () => {
    expect(formatSalary(225990)).toBe("22.5万"); // 225,990 -> 225,900
    expect(formatSalary(225910)).toBe("22.5万"); // 225,910 -> 225,900
  });

  it("handles zero correctly", () => {
    expect(formatSalary(0)).toBe("0万");
  });

  it("handles large numbers correctly", () => {
    expect(formatSalary(1000000)).toBe("100万");
    expect(formatSalary(1004000)).toBe("100.4万");
  });
});

describe("formatPayment", () => {
  it("formats minimum amount only (Pattern 1)", () => {
    expect(
      formatPayment({
        salary_min: 250000,
        salary_max: 300000,
        salary_display_type: 2,
      })
    ).toBe("25万");
  });

  it("formats minimum with tilde (Pattern 2)", () => {
    expect(
      formatPayment({
        salary_min: 250000,
        salary_max: 0,
        salary_display_type: 1,
      })
    ).toBe("25万〜");
  });

  it("formats full range with min and max (Pattern 3)", () => {
    expect(
      formatPayment({
        salary_min: 225900,
        salary_max: 404000,
        salary_display_type: 1,
      })
    ).toBe("22.5万〜40.4万");
  });

  it("formats range display with decimals correctly", () => {
    expect(
      formatPayment({
        salary_min: 225900,
        salary_max: 404000,
        salary_display_type: 1,
      })
    ).toBe("22.5万〜40.4万");
  });
});
