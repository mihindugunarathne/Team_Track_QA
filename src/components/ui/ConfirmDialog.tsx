"use client";

export function ConfirmDialog({
  title,
  body,
  error,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  confirmTone = "danger",
  busy,
  onConfirm,
  onCancel,
}: {
  title: string;
  body: string;
  error?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmTone?: "danger" | "primary";
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/40 px-4 py-6">
      <div className="card w-full min-w-0 max-w-sm space-y-4 overflow-hidden p-6">
        <h2 className="break-words text-lg font-extrabold [overflow-wrap:anywhere]">{title}</h2>
        <p className="break-words text-sm text-muted [overflow-wrap:anywhere]">{body}</p>
        {error ? (
          <p className="break-words text-sm font-semibold text-error [overflow-wrap:anywhere]">
            {error}
          </p>
        ) : null}
        <div className="flex min-w-0 gap-2">
          <button
            type="button"
            disabled={busy}
            className={`${confirmTone === "primary" ? "btn-primary" : "btn-danger"} flex-1 disabled:pointer-events-none disabled:opacity-50`}
            onClick={onConfirm}
          >
            {busy ? "Working…" : confirmLabel}
          </button>
          <button
            type="button"
            disabled={busy}
            className="btn-ghost flex-1"
            onClick={onCancel}
          >
            {cancelLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
