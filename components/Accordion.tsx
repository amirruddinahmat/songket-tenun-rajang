import type { ReactNode } from "react";

export function Accordion({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group border-b border-gold/30">
      <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3 font-medium">
        {title}
        <svg
          viewBox="0 0 24 24"
          className="size-4 shrink-0 transition-transform duration-200 ease-atelier group-open:rotate-45"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M12 4v16M4 12h16" />
        </svg>
      </summary>
      <div className="pb-6 text-sm leading-relaxed text-taupe">{children}</div>
    </details>
  );
}
