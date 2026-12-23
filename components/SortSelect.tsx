"use client";

import { useRouter } from "next/navigation";

export function SortSelect({ value, options }: { value: string; options: { value: string; label: string; href: string }[] }) {
  const router = useRouter();
  return (
    <label className="relative flex items-center gap-2 text-sm text-taupe">
      Sort by
      <select
        className="min-h-11 appearance-none bg-transparent pr-6 text-ink transition-colors duration-200 hover:text-taupe"
        value={value}
        onChange={(e) => {
          const option = options.find((o) => o.value === e.target.value);
          if (option) router.replace(option.href, { scroll: false });
        }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 size-4 text-ink"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="m6 9.5 6 6 6-6" />
      </svg>
    </label>
  );
}
