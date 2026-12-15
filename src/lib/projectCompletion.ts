import type { TaskItem } from "@/lib/types";
import { displayTaskStatus } from "@/lib/pmUi";

export function openTasksForProjectComplete(tasks: TaskItem[]) {
  return tasks.filter((task) => task.status !== "completed");
}

export function primaryOpenProjectTask(tasks: TaskItem[]) {
  const open = openTasksForProjectComplete(tasks);
  return (
    open.find((task) => task.status === "running") ??
    open.find((task) => task.status === "on_hold") ??
    open.find((task) => task.status === "overdue") ??
    open[0] ??
    null
  );
}

export function projectCompleteBlockerMessage(task: TaskItem) {
  const label = displayTaskStatus(task.status);
  return `“${task.taskName}” is still ${label.toLowerCase()}. Complete it before marking this project completed.`;
}