import { describe, it, expect } from "vitest";
import { cn, formatDate, formatDateRange, slugify } from "@/lib/utils";

describe("cn", () => {
  it("joins truthy class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("drops falsy values", () => {
    expect(cn("a", false && "b", null, undefined, "c")).toBe("a c");
  });

  it("merges conflicting tailwind utilities, last wins", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });
});

describe("formatDate", () => {
  it("formats a YYYY-MM string as short month and year", () => {
    expect(formatDate("2022-08")).toBe("Aug 2022");
  });

  it("handles single-digit months (January is month 01)", () => {
    expect(formatDate("2024-01")).toBe("Jan 2024");
  });

  it("handles December (month 12)", () => {
    expect(formatDate("2023-12")).toBe("Dec 2023");
  });
});

describe("formatDateRange", () => {
  it("joins start and end dates with an em dash", () => {
    expect(formatDateRange("2020-06", "2022-07")).toBe("Jun 2020 — Jul 2022");
  });

  it("renders 'Present' when end is null", () => {
    expect(formatDateRange("2022-08", null)).toBe("Aug 2022 — Present");
  });
});

describe("slugify", () => {
  it("lowercases and hyphenates spaces", () => {
    expect(slugify("Real-Time Data Platform")).toBe("real-time-data-platform");
  });

  it("strips special characters", () => {
    expect(slugify("dbt (dbt + Looker)")).toBe("dbt-dbt-looker");
  });

  it("trims leading and trailing separators", () => {
    expect(slugify("  C++  ")).toBe("c");
    expect(slugify("___hello___")).toBe("hello");
  });

  it("collapses runs of separators into a single hyphen", () => {
    expect(slugify("a   b___c")).toBe("a-b-c");
  });

  it("returns an empty string for empty input", () => {
    expect(slugify("")).toBe("");
  });
});
