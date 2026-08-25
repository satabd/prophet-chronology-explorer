import { CalendarModel } from './types';

export const calendarModels: CalendarModel[] = [
  {
    id: 'lunar-only',
    name: 'Pure Lunar Calendar',
    description: '12 lunar months without intercalation.',
    convert(year, month, day) {
      return {
        yearCE: year,
        month,
        day,
        season: 'unknown',
        confidence: 0.5,
        notes: ['Season calculation pending']
      };
    }
  },
  {
    id: 'nasi-intercalated',
    name: 'Nasi / Intercalated Calendar',
    description: 'Research model for pre-Islamic intercalation.',
    convert(year, month, day) {
      return {
        yearCE: year,
        month,
        day,
        season: 'unknown',
        confidence: 0.5,
        notes: ['Intercalation rules remain configurable']
      };
    }
  }
];
