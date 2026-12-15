export function FilterChips<T extends string>({
  items,
  value,
  onChange,
}: {
  items: { id: T; label: string; count?: number }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const active = value === item.id;
        const showCount = item.count != null && item.count > 0;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={`inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-[13px] font-semibold ${
              active
                ? "border-primary bg-primary text-white"
                : "border-border bg-surface text-muted hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
            }`}
          >
            {item.label}
            {showCount ? (
              <span
                className={`min-w-[1.25rem] rounded-md px-1.5 text-center text-[11px] font-bold tabular-nums ${
                  active ? "bg-white/20" : "bg-error-soft text-error"
                }`}
              >
                {item.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
