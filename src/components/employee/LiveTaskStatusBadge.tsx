"use client";

import { useEffect, useMemo, useState } from "react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  fetchAppSettings,
  liveIsTimeEnded,
  settingsForShift,
} from "@/lib/employee";
import { displayTaskStatus, taskStatusTone } from "@/lib/pmUi";
import { colors } from "@/lib/theme";
import { AppSettings, TaskItem } from "@/lib/types";

export function LiveTaskStatusBadge({ task }: { task: TaskItem }) {
  const [now, setNow] = useState(() => Date.now());
  const [settings, setSettings] = useState<AppSettings | null>(null);

  useEffect(() => {
    void fetchAppSettings().then(setSettings);
  }, []);

  useEffect(() => {
    if (
      task.status !== "running" &&
      task.status !== "on_hold" &&
      task.status !== "overdue"
    ) {
      return;
    }
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [task.status]);

  const shiftSettings = settings ? settingsForShift(settings, task.shift) : null;

  const overdue = useMemo(() => {
    if (task.status === "completed") return false;
    if (task.status === "overdue") return true;
    if (!settings) return Boolean(task.isTimeEnded);
    return liveIsTimeEnded(task, shiftSettings, now);
  }, [now, settings, shiftSettings, task]);

  if (overdue) {
    return <StatusBadge label="Overdue" bg={colors.errorSoft} fg={colors.error} />;
  }

  const tone = taskStatusTone(task.status);
  return <StatusBadge label={displayTaskStatus(task.status)} {...tone} />;
}