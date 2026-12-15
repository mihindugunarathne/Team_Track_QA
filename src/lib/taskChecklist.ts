import { TaskItem } from "@/lib/types";

const CHECKLIST_BLOCK_MESSAGE =
  "Tick every checklist item before completing this task.";

/** Sub-task checklist and task-type checkbox fields must all be ticked. */
export function checklistIncompleteMessage(task: TaskItem): string | null {
  const subTasks = task.subTasks ?? [];
  if (subTasks.length > 0 && subTasks.some((item) => !item.completed)) {
    return CHECKLIST_BLOCK_MESSAGE;
  }
  for (const field of task.taskKind?.fields ?? []) {
    if (field.kind !== "checkbox") continue;
    const items = field.items ?? [];
    if (items.length > 0 && items.some((item) => !item.selected)) {
      return CHECKLIST_BLOCK_MESSAGE;
    }
  }
  return null;
}

export function isChecklistComplete(task: TaskItem) {
  return checklistIncompleteMessage(task) === null;
}