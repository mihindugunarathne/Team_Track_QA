/** Compare calendar dates in `YYYY-MM-DD` form. */
export function isDueAfterStart(startDate: string, dueDate: string) {
  if (!startDate.trim() || !dueDate.trim()) return true;
  return dueDate.trim() > startDate.trim();
}

export const PROJECT_DUE_AFTER_START_MESSAGE = "Due date must be after the start date.";

/** Earliest allowed due date when start is set (day after start). */
export function minDueDateAfterStart(startDate: string) {
  if (!startDate.trim()) return undefined;
  const date = new Date(`${startDate.trim()}T12:00:00`);
  if (Number.isNaN(date.getTime())) return undefined;
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
}