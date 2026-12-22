interface Props {
  /** full: seal with subtitle. header: compact lockup. monogram: crest alone. */
  variant?: "full" | "header" | "monogram";
  className?: string;
}

/**
 * The crest: a pucuk rebung (bamboo shoot) and its mirror image, as the motif is woven in
 * facing rows, crossed by the weaver's shuttle on the warp axis inside an elongated octagon.
 * Keep the two shoots symmetrical: a single upright one under the shuttle reads as a hat.
 * Strokes do not scale, so the line stays a 1px hairline at every size.
 */
function Crest({ detail, className }: { detail: boolean; className: string }) {
  return (
    <svg
      viewBox="0 0 56 80"
      aria-hidden="true"
      className={`shrink-0 text-gold ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g className="[&_*]:[vector-effect:non-scaling-stroke]">
        <path d="M16 1H40L55 18V62L40 79H16L1 62V18Z" />
        {/* two shoots on a shared base, broken where the shuttle passes over them */}
        <path d="M28 12 14.2 37M28 12 41.8 37M28 68 14.2 43M28 68 41.8 43" />
        <path d="M28 21 18.8 36.8M28 21 37.2 36.8M28 59 18.8 43.2M28 59 37.2 43.2" />
        {/* shuttle and its eye */}
        <path d="M6 40C13 35.6 43 35.6 50 40C43 44.4 13 44.4 6 40Z" />
        <path d="M23 40H33" />
        {/* warp axis */}
        <path d="M28 5V12M28 68V75" />
        {detail && <path d="M28 21V36.7M28 59V43.3M28 29.5 23.6 36.7M28 29.5 32.4 36.7M28 50.5 23.6 43.3M28 50.5 32.4 43.3" />}
      </g>
    </svg>
  );
}

export function BrandLogo({ variant = "header", className = "" }: Props) {
  if (variant === "monogram") {
    return (
      <span role="img" aria-label="Songket Tenun Rajang" className={`inline-block ${className}`}>
        <Crest detail className="h-full w-auto" />
      </span>
    );
  }

  if (variant === "full") {
    return (
      <span className={`inline-flex flex-col items-center text-center font-serif uppercase ${className}`}>
        <Crest detail className="h-20 w-auto" />
        {/* the negative margin cancels the tracking after the last letter, keeping the line centred */}
        <span className="mt-5 -mr-[0.26em] text-[clamp(0.9rem,4vw,1.125rem)] leading-tight font-semibold tracking-[0.26em] whitespace-nowrap">
          Songket Tenun Rajang
        </span>
        <span className="mt-2 -mr-[0.2em] text-[0.6875rem] leading-tight font-semibold tracking-[0.2em] whitespace-nowrap lining-nums opacity-80">
          Kampung Kuala Rajang • Est. 1991
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex flex-col items-center gap-1.5 lg:flex-row lg:gap-3.5 ${className}`}>
      <Crest detail={false} className="h-7 w-auto lg:h-10" />
      <span className="-mr-[0.26em] font-serif text-[clamp(0.5rem,2.7vw,0.75rem)] leading-none font-semibold tracking-[0.26em] whitespace-nowrap uppercase xl:text-[0.9375rem]">
        Songket Tenun Rajang
      </span>
    </span>
  );
}
