import { dateKey } from "@/lib/employee";
import type { AppSettings } from "@/lib/types";
import { isDueAfterStart } from "@/lib/projectDates";

function parseYmd(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDaysLocal(date: Date, amount: number) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + amount);
  return next;
}

function isWorkday(day: Date, workdays: number[], holidays: Set<string>) {
  return workdays.includes(day.getDay()) && !holidays.has(dateKey(day));
}

export function countWorkingDaysBetween(
  startDate: string,
  dueDate: string,
  workdays: number[],
  holidayDates: string[]
) {
  if (!isDueAfterStart(startDate, dueDate)) return 0;
  const holidays = new Set(holidayDates);
  const start = parseYmd(startDate.trim());
  const end = parseYmd(dueDate.trim());
  let count = 0;
  for (let day = start; day <= end; day = addDaysLocal(day, 1)) {
    if (isWorkday(day, workdays, holidays)) count += 1;
  }
  return count;
}

export function estimateProjectDays(
  startDate: string,
  dueDate: string,
  settings: AppSettings
): number | null {
  if (!startDate.trim() || !dueDate.trim() || !isDueAfterStart(startDate, dueDate)) {
    return null;
  }
  const workdays = settings.workdays?.length ? settings.workdays : [1, 2, 3, 4, 5];
  return countWorkingDaysBetween(startDate, dueDate, workdays, settings.holidayDates ?? []);
}

export function estimateProjectDaysHint(
  startDate: string,
  dueDate: string,
  settings: AppSettings | null
) {
  if (!settings || !startDate.trim() || !dueDate.trim() || !isDueAfterStart(startDate, dueDate)) {
    return null;
  }
  const workdays = settings.workdays?.length ? settings.workdays : [1, 2, 3, 4, 5];
  const dayCount = countWorkingDaysBetween(
    startDate,
    dueDate,
    workdays,
    settings.holidayDates ?? []
  );
  return `${dayCount} working day${dayCount === 1 ? "" : "s"} from start to due — editable`;
}