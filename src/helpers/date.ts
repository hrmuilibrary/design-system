// The `.js` extensions are required: this package is `"type": "module"`, so webpack
// rejects extensionless deep imports from it.
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import 'dayjs/locale/en.js';
import 'dayjs/locale/hy-am.js';
import 'dayjs/locale/ru.js';
import { getDayJSLocale } from './locale';

dayjs.extend(utc);

type DateValue = string | Date | null | undefined;

/** Formats a date in the selected language, or returns `defaultValue` for an empty or invalid one. */
export const formatDate = (value: DateValue, format: string, defaultValue = ''): string => {
  if (!value || !dayjs(value).isValid()) {
    return defaultValue;
  }
  return dayjs(value).locale(getDayJSLocale()).format(format);
};

/** Same as `formatDate`, but in UTC instead of the browser's time zone. */
export const formatDateUTC = (value: DateValue, format: string, defaultValue = ''): string => {
  if (!value || !dayjs(value).isValid()) {
    return defaultValue;
  }
  return dayjs.utc(value).locale(getDayJSLocale()).format(format);
};

export const isSameDay = (date1?: Date, date2?: Date): boolean => {
  if (!date1 || !date2) {
    return false;
  }
  return dayjs(date1).isSame(date2, 'day');
};

/** From Monday of the current week up to now. */
export const getCurrentWeekWorkdaysRange = (): [Date, Date] => {
  const today = new Date();
  const start = new Date(today);
  const day = today.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;

  start.setDate(today.getDate() + diffToMonday);

  return [start, new Date(today)];
};
