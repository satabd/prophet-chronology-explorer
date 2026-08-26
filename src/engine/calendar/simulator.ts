export type SimulatorModelId = "lunar-only" | "nasi-intercalated";

export type Season = "winter" | "spring" | "summer" | "autumn";

export interface DriftPoint {
  yearCE: number;
  solarDay: number;
  season: Season;
}

export interface SimulationInput {
  modelId: SimulatorModelId;
  yearAH: number;
  month: number;
  day: number;
}

export interface SimulationResult {
  yearCE: number | null;
  julianDate: string | null;
  weekday: string | null;
  solarDay: number | null;
  season: Season | "undetermined";
  rangeDays: number | null;
  assumptions: string[];
  warning?: string;
}

// Standard astronomical tabular Islamic epoch: 1 Muharram 1 AH =
// Thursday 15 July 622 in the Julian calendar (JDN 1948439).
// The standard civil epoch is one day later (16 July 622 Julian).
const ISLAMIC_ASTRONOMICAL_EPOCH_JDN = 1948439;
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const normalizeDay = (day: number) => ((day - 1) % 365 + 365) % 365 + 1;

function seasonForDay(day: number): Season {
  if (day < 80 || day >= 355) return "winter";
  if (day < 172) return "spring";
  if (day < 266) return "summer";
  return "autumn";
}

function islamicToJdn(year: number, month: number, day: number) {
  return day
    + Math.ceil(29.5 * (month - 1))
    + (year - 1) * 354
    + Math.floor((3 + 11 * year) / 30)
    + ISLAMIC_ASTRONOMICAL_EPOCH_JDN - 1;
}

function jdnToJulian(jdn: number) {
  const c = jdn + 32082;
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = d - 4800 + Math.floor(m / 10);
  return { year, month, day };
}

function isJulianLeapYear(year: number) {
  return year % 4 === 0;
}

function julianDayOfYear(year: number, month: number, day: number) {
  const lengths = [31, isJulianLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return lengths.slice(0, month - 1).reduce((sum, value) => sum + value, 0) + day;
}

function formatJulianDate(year: number, month: number, day: number) {
  return `${day} ${MONTH_NAMES[month - 1]} ${year} (Julian)`;
}

function isIslamicTabularLeapYear(year: number) {
  return ((11 * year + 14) % 30) < 11;
}

function tabularMonthLength(year: number, month: number) {
  if (month === 12) return isIslamicTabularLeapYear(year) ? 30 : 29;
  return month % 2 === 1 ? 30 : 29;
}

function invalidResult(message: string): SimulationResult {
  return {
    yearCE: null,
    julianDate: null,
    weekday: null,
    solarDay: null,
    season: "undetermined",
    rangeDays: null,
    assumptions: ["The requested date is outside the selected tabular calendar."],
    warning: message,
  };
}

/**
 * Illustrative drift only. The lunar-only series uses the mean tropical/lunar
 * difference. The intercalated series uses a conventional 7-leap-months-in-19-years
 * pedagogical cycle. Its phase is NOT asserted to be the historical Meccan cycle.
 */
export function getMonthDriftSeries(modelId: SimulatorModelId, month: number, startYear: number, endYear: number): DriftPoint[] {
  const anchor = 48 + (month - 1) * 29.53;
  const leapYears = new Set([3, 6, 8, 11, 14, 17, 19]);
  let offset = 0;

  return Array.from({ length: endYear - startYear + 1 }, (_, index) => {
    if (index > 0) {
      const previousCycleYear = ((index - 1) % 19) + 1;
      offset -= 10.8752;
      if (modelId === "nasi-intercalated" && leapYears.has(previousCycleYear)) offset += 29.53;
    }
    const rawDay = modelId === "lunar-only" ? anchor - index * 10.8752 : anchor + offset;
    const solarDay = normalizeDay(rawDay);
    return { yearCE: startYear + index, solarDay, season: seasonForDay(solarDay) };
  });
}

export function simulateCalendarDate(input: SimulationInput): SimulationResult {
  if (!Number.isInteger(input.yearAH) || input.yearAH < 1 || !Number.isInteger(input.month) || input.month < 1 || input.month > 12 || !Number.isInteger(input.day) || input.day < 1) {
    return invalidResult("Invalid Hijri date for the tabular calendar.");
  }

  if (input.modelId === "lunar-only" && input.day > tabularMonthLength(input.yearAH, input.month)) {
    return invalidResult("Invalid day for this month in the astronomical tabular calendar.");
  }

  if (input.modelId === "nasi-intercalated") {
    return {
      yearCE: null,
      julianDate: null,
      weekday: null,
      solarDay: null,
      season: "undetermined",
      rangeDays: null,
      assumptions: [
        "The historical Meccan intercalation phase and leap-month placement are not securely known.",
        "The 19-year visualization is illustrative only and is not used to manufacture a civil date.",
      ],
      warning: "No exact CE date is returned for the generic nasīʾ model. Choose a named historical reconstruction before assigning a civil date.",
    };
  }

  const jdn = islamicToJdn(input.yearAH, input.month, input.day);
  const julian = jdnToJulian(jdn);
  const solarDay = julianDayOfYear(julian.year, julian.month, julian.day);

  return {
    yearCE: julian.year,
    julianDate: formatJulianDate(julian.year, julian.month, julian.day),
    weekday: WEEKDAYS[((jdn % 7) + 7) % 7],
    solarDay,
    season: seasonForDay(solarDay),
    rangeDays: 1,
    assumptions: [
      "Standard astronomical tabular Islamic calendar (epoch: 15 July 622 Julian).",
      "This is a calculated calendar, not a reconstruction of actual crescent observation.",
      input.yearAH < 10
        ? "Before the Farewell Pilgrimage, any historical intercalation can shift the civil date by one or more lunar months."
        : "Crescent observation can still shift a tabular result by about one day.",
    ],
  };
}
