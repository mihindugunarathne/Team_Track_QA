"use client";

import { useEffect, useRef, useState } from "react";

export function ExpandableText({
  text,
  className = "",
  collapsedClassName = "line-clamp-6",
  moreLabel = "See more",
  lessLabel = "See less",
}: {
  text: string;
  className?: string;
  collapsedClassName?: string;
  moreLabel?: string;
  lessLabel?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (expanded) {
      setOverflows(true);
      return;
    }

    const measure = () => {
      setOverflows(el.scrollHeight > el.clientHeight + 1);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [text, expanded, collapsedClassName]);

  return (
    <div className="min-w-0 max-w-full">
      <p
        ref={ref}
        className={`max-w-full min-w-0 break-words whitespace-pre-wrap [overflow-wrap:anywhere] ${className} ${
          expanded ? "" : collapsedClassName
        }`}
      >
        {text}
      </p>
      {overflows ? (
        <button
          type="button"
          onClick={() => setExpanded((open) => !open)}
          className="mt-1.5 text-sm font-bold text-primary hover:underline"
        >
          {expanded ? lessLabel : moreLabel}
        </button>
      ) : null}
    </div>
  );
}