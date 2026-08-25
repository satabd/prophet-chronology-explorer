import { describe, expect, it } from "vitest";
import { getMonthDriftSeries, simulateCalendarDate } from "./simulator";

describe("calendar simulator", () => {
  it("moves a lunar month roughly eleven days earlier each solar year", () => {
    const series = getMonthDriftSeries("lunar-only", 1, 620, 622);
    expect(series).toHaveLength(3);
    expect(series[1].solarDay - series[0].solarDay).toBeCloseTo(-10.875, 2);
  });

  it("keeps the experimental intercalated model seasonally bounded", () => {
    const series = getMonthDriftSeries("nasi-intercalated", 9, 560, 640);
    const days = series.map((point) => point.solarDay);
    expect(Math.max(...days) - Math.min(...days)).toBeLessThan(45);
  });

  it("returns a transparent range and assumptions", () => {
    const result = simulateCalendarDate({ modelId: "lunar-only", yearAH: 10, month: 12, day: 9 });
    expect(result.rangeDays).toBe(2);
    expect(result.assumptions.length).toBeGreaterThan(0);
    expect(result.confidence).toBeLessThanOrEqual(1);
  });
});
