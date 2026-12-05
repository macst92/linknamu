import { describe, expect, it } from "vitest";
import { formatClicks } from "@/lib/format";

describe("formatClicks", () => {
  it("천 단위 쉼표와 '회'를 붙인다", () => {
    expect(formatClicks(0)).toBe("0회");
    expect(formatClicks(7)).toBe("7회");
    expect(formatClicks(1234)).toBe("1,234회");
  });
});
