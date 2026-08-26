import { describe, expect, it } from "vitest";
import { getMonthDriftSeries, simulateCalendarDate } from "./simulator";

describe("calendar simulator", () => {
  it("moves a lunar month roughly eleven days earlier each solar year", () => {
    const series = getMonthDriftSeries("lunar-only", 1, 620, 622);
    expect(series).toHaveLength(3);
    expect(series[1].solarDay - series[0].solarDay).toBeCloseTo(-10.8752, 2);
  });

  it("keeps the illustrative 19-year intercalated drift bounded without claiming a historical phase", () => {
    const series = getMonthDriftSeries("nasi-intercalated", 9, 560, 578);
    const days = series.map((point) => point.solarDay);
    expect(Math.max(...days) - Math.min(...days)).toBeLessThan(45);
  });

  it("matches the strong Farewell Hajj weekday anchor in the astronomical tabular model", () => {
    const result = simulateCalendarDate({ modelId: "lunar-only", yearAH: 10, month: 12, day: 9 });
    expect(result.julianDate).toBe("6 Mar 632 (Julian)");
    expect(result.weekday).toBe("Friday");
    expect(result.yearCE).toBe(632);
  });

  it("shows the Badr weekday conflict rather than silently forcing Friday", () => {
    const result = simulateCalendarDate({ modelId: "lunar-only", yearAH: 2, month: 9, day: 17 });
    expect(result.julianDate).toBe("12 Mar 624 (Julian)");
    expect(result.weekday).toBe("Monday");
  });

  it("does not manufacture an exact civil date for the generic Nasi model", () => {
    const result = simulateCalendarDate({ modelId: "nasi-intercalated", yearAH: 2, month: 9, day: 17 });
    expect(result.yearCE).toBeNull();
    expect(result.julianDate).toBeNull();
    expect(result.warning).toMatch(/No exact CE date/);
  });

  it("rejects a thirtieth day in a 29-day tabular month", () => {
    const result = simulateCalendarDate({ modelId: "lunar-only", yearAH: 10, month: 2, day: 30 });

    expect(result.julianDate).toBeNull();
    expect(result.warning).toMatch(/invalid/i);
  });

  it("rejects 30 Dhu al-Hijjah in a non-leap tabular year", () => {
    const result = simulateCalendarDate({ modelId: "lunar-only", yearAH: 3, month: 12, day: 30 });

    expect(result.julianDate).toBeNull();
    expect(result.warning).toMatch(/invalid/i);
  });
});
