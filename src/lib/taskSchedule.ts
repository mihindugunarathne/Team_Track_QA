import { liveIsTaskOverdue } from "@/lib/employee";
import { TaskItem, TaskStatus } from "@/lib/types";

export type TaskHorizon = "today" | "upcoming" | "all";
export type TaskSectionKey = "overdue" | "today" | "upcoming" | "completed";

const SECTION_ORDER: TaskSectionKey[] = ["overdue", "today", "upcoming", "completed"];

const STATUS_RANK: Record<TaskStatus, number> = {
  running: 0,
  on_hold: 1,
  overdue: 2,
  not_started: 3,
  completed: 4,
};

function asDate(value?: string | null) {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameCalendarDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isTaskOverdue(task: TaskItem, now = Date.now()) {
  return liveIsTaskOverdue(task, now);
}

export function isCompletedToday(task: TaskItem, now = new Date()) {
  if (task.status !== "completed" || !task.endedAt) return false;
  const ended = asDate(task.endedAt);
  return ended ? isSameCalendarDay(ended, now) : false;
}

function sectionData(
  key: TaskSectionKey,
  groups: Record<TaskSectionKey, TaskItem[]>,
  horizon: TaskHorizon,
  now: Date
) {
  if (horizon === "today" && key === "completed") {
    return groups.completed.filter((task) => isCompletedToday(task, now));
  }
  return groups[key];
}

function uniqueTasks(items: TaskItem[]) {
  const seen = new Set<string>();
  const out: TaskItem[] = [];
  for (const task of items) {
    const id = String(task.id);
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(task);
  }
  return out;
}

function statusFilterTitle(status: TaskStatus) {
  switch (status) {
    case "running":
      return "In progress";
    case "on_hold":
      return "On hold";
    case "not_started":
      return "Not started";
    case "overdue":
      return "Overdue";
    case "completed":
      return "Completed";
    default:
      return status;
  }
}

export function taskMatchesStatusColumn(task: TaskItem, column: TaskStatus) {
  if (column === "overdue") return isTaskOverdue(task);
  if (column === "completed") return task.status === "completed";
  if (isTaskOverdue(task)) return false;
  return task.status === column;
}

export function taskScheduleSection(task: TaskItem, now = new Date()): TaskSectionKey {
  if (task.status === "completed") return "completed";
  if (isTaskOverdue(task)) return "overdue";
  if (task.status === "running" || task.status === "on_hold") return "today";
  if (task.mustFinishToday || task.isNearEnd) return "today";

  const started = asDate(task.startedAt);
  if (started && isSameCalendarDay(started, now)) return "today";

  const created = asDate(task.createdAt);
  if (created && isSameCalendarDay(created, now)) return "today";

  return "upcoming";
}

function compareOpenTasks(a: TaskItem, b: TaskItem) {
  if (Boolean(a.mustFinishToday) !== Boolean(b.mustFinishToday)) {
    return a.mustFinishToday ? -1 : 1;
  }
  const rank = STATUS_RANK[a.status] - STATUS_RANK[b.status];
  if (rank !== 0) return rank;
  return (asDate(a.createdAt)?.getTime() ?? 0) - (asDate(b.createdAt)?.getTime() ?? 0);
}

function compareCompleted(a: TaskItem, b: TaskItem) {
  return (
    (asDate(b.endedAt)?.getTime() ?? asDate(a.createdAt)?.getTime() ?? 0) -
    (asDate(a.endedAt)?.getTime() ?? asDate(a.createdAt)?.getTime() ?? 0)
  );
}

export function groupTasksBySchedule(tasks: TaskItem[], now = new Date()) {
  const groups: Record<TaskSectionKey, TaskItem[]> = {
    overdue: [],
    today: [],
    upcoming: [],
    completed: [],
  };

  for (const task of tasks) {
    groups[taskScheduleSection(task, now)].push(task);
  }

  groups.overdue.sort(compareOpenTasks);
  groups.today.sort(compareOpenTasks);
  groups.upcoming.sort(compareOpenTasks);
  groups.completed.sort(compareCompleted);
  return groups;
}

export function scheduleSections(
  tasks: TaskItem[],
  horizon: TaskHorizon,
  now = new Date(),
  statusFilter: "all" | TaskStatus = "all"
) {
  const groups = groupTasksBySchedule(tasks, now);

  if (statusFilter !== "all") {
    if (statusFilter === "completed") {
      if (horizon === "upcoming") return [];
      const data = sectionData("completed", groups, horizon, now);
      return data.length ? [{ key: "completed", title: "Completed", data }] : [];
    }

    const horizonScoped =
      horizon === "all"
        ? tasks
        : horizon === "today"
          ? uniqueTasks([
              ...groups.overdue,
              ...groups.today,
              ...groups.upcoming.filter((task) => task.status === statusFilter),
            ])
          : groups.upcoming.filter((task) => task.status === statusFilter);

    const data = [...horizonScoped].sort(compareOpenTasks);
    return data.length
      ? [{ key: "today", title: statusFilterTitle(statusFilter), data }]
      : [];
  }

  const keys: TaskSectionKey[] =
    horizon === "today" ? ["overdue", "today"] : horizon === "upcoming" ? ["upcoming"] : SECTION_ORDER;

  return keys
    .map((key) => {
      const data = sectionData(key, groups, horizon, now);
      return {
        key,
        title:
          key === "overdue"
            ? "Overdue"
            : key === "today"
              ? "Today"
              : key === "upcoming"
                ? "Upcoming"
                : "Completed",
        data,
      };
    })
    .filter((section) => section.data.length > 0);
}

export function scheduleCounts(tasks: TaskItem[], now = new Date()) {
  const groups = groupTasksBySchedule(tasks, now);
  const completedToday = groups.completed.filter((task) => isCompletedToday(task, now)).length;
  return {
    today: groups.overdue.length + groups.today.length + completedToday,
    upcoming: groups.upcoming.length,
    all: tasks.length,
  };
}

export function statusSummaryCounts(tasks: TaskItem[], now = Date.now()) {
  const next: Record<TaskStatus | "all", number> = {
    all: tasks.length,
    running: 0,
    on_hold: 0,
    overdue: 0,
    not_started: 0,
    completed: 0,
  };
  for (const task of tasks) {
    if (task.status === "completed") {
      next.completed += 1;
    } else if (isTaskOverdue(task, now)) {
      next.overdue += 1;
    } else {
      next[task.status] += 1;
    }
  }
  return next;
}

export function taskCalendarDate(task: TaskItem) {
  return asDate(task.endedAt) ?? asDate(task.startedAt) ?? asDate(task.createdAt);
}
