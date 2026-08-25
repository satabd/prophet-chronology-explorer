export interface CalendarResult {
  yearCE: number;
  month: number;
  day: number;
  season: string;
  weekday?: string;
  confidence: number;
  notes?: string[];
}

export interface CalendarModel {
  id: string;
  name: string;
  description: string;
  convert(year: number, month: number, day: number): CalendarResult;
}
