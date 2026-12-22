import type { Availability } from "@/data/products";

export function AvailabilityBadge({ availability }: { availability: Availability }) {
  const ready = availability === "Ready Stock";
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold bg-silk px-2.5 py-1 text-xs whitespace-nowrap text-ink">
      <span aria-hidden="true" className={`size-1.5 rounded-full border border-gold ${ready ? "bg-gold" : ""}`} />
      {availability}
    </span>
  );
}
