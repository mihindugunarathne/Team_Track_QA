import { projectPriorityLabel, projectPriorityTone } from "@/lib/pmUi";
import type { ProjectPriority } from "@/lib/types";

export function ProjectPriorityBadge({
  priority,
}: {
  priority?: ProjectPriority | string | null;
}) {
  const label = projectPriorityLabel(priority);
  if (!label) return null;
  const tone = projectPriorityTone(priority);
  return (
    <span
      className="inline-flex min-h-6 items-center rounded-md px-2 text-[12px] font-semibold"
      style={{ background: tone.bg, color: tone.fg }}
    >
      {label}
    </span>
  );
}