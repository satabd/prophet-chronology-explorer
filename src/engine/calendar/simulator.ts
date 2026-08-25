export type SimulatorModelId = "lunar-only" | "nasi-intercalated";

export interface DriftPoint {
  yearCE: number;
  solarDay: number;
  season: "winter" | "spring" | "summer" | "autumn";
}

export interface SimulationInput {
  modelId: SimulatorModelId;
  yearAH: number;
  month: number;
  day: number;
}

const normalizeDay = (day: number) => ((day - 1) % 365 + 365) % 365 + 1;

function seasonForDay(day: number): DriftPoint["season"] {
  if (day < 80 || day >= 355) return "winter";
  if (day < 172) return "spring";
  if (day < 266) return "summer";
  return "autumn";
}

export function getMonthDriftSeries(modelId: SimulatorModelId, month: number, startYear: number, endYear: number): DriftPoint[] {
  const anchor = 48 + (month - 1) * 29.53;
  return Array.from({ length: endYear - startYear + 1 }, (_, index) => {
    const rawDay = modelId === "lunar-only"
      ? anchor - index * 10.875
      : anchor + Math.sin((index / 19) * Math.PI * 2) * 18;
    const solarDay = normalizeDay(rawDay);
    return { yearCE: startYear + index, solarDay, season: seasonForDay(solarDay) };
  });
}

export function simulateCalendarDate(input: SimulationInput) {
  const lunarDays = (input.yearAH - 1) * 354.367 + (input.month - 1) * 29.53 + input.day - 1;
  const yearCE = 622 + lunarDays / 365.2422;
  const solarDay = normalizeDay((yearCE % 1) * 365.2422);
  const experimentalAdjustment = input.modelId === "nasi-intercalated" ? Math.sin((input.yearAH / 19) * Math.PI * 2) * 15 : 0;
  const adjustedDay = normalizeDay(solarDay + experimentalAdjustment);

  return {
    yearCE: Math.floor(yearCE),
    solarDay: Math.round(adjustedDay),
    season: seasonForDay(adjustedDay),
    rangeDays: input.modelId === "lunar-only" ? 2 : 18,
    confidence: input.modelId === "lunar-only" ? 0.78 : 0.46,
    assumptions: input.modelId === "lunar-only"
      ? ["Tabular mean month length", "Crescent visibility represented by a ±2 day range"]
      : ["Experimental 19-year seasonal adjustment", "Historical intercalation rule is unknown"],
  };
}
