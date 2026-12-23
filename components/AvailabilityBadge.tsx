import type { Availability } from "@/data/products";

/** `plain` drops the backing plate when the badge sits on the page rather than over a picture */
export function AvailabilityBadge({ availability, plain = false }: { availability: Availability; plain?: boolean }) {
  const ready = availability === "Ready Stock";
  return (
    <span className={`eyebrow inline-flex items-center gap-2 leading-none whitespace-nowrap text-ink ${plain ? "" : "bg-silk/95 px-2.5 py-1.5"}`}>
      <span aria-hidden="true" className={`size-1.5 rounded-full border border-gold ${ready ? "bg-gold" : ""}`} />
      {availability}
    </span>
  );
}
