"use client";

export function LoadMoreButton({
  hasMore,
  loading,
  onClick,
  label = "Load more",
  className = "",
}: {
  hasMore: boolean;
  loading: boolean;
  onClick: () => void;
  label?: string;
  className?: string;
}) {
  if (!hasMore) return null;
  return (
    <div className={`mt-4 flex justify-center ${className}`.trim()}>
      <button
        type="button"
        className="btn-primary h-11 w-full min-h-11 max-w-lg text-[15px] font-bold shadow-[0_1px_2px_rgba(21,32,51,0.08)]"
        disabled={loading}
        onClick={onClick}
        aria-busy={loading}
      >
        {loading ? "Loading…" : label}
      </button>
    </div>
  );
}