import Image from "next/image";
import Link from "next/link";
import type { looksFor } from "@/data/products";
import { HeroDrift } from "./HeroDrift";
import { Reveal } from "./Reveal";

interface Props {
  id: string;
  look: ReturnType<typeof looksFor>[number];
  /** Lower object-position for wide screens, where object-top would cut off the songket */
  crop: string;
  eyebrow: string;
  title: string;
  href: string;
  cta: string;
  /** First band: holds the h1, sits under the transparent header and animates on load */
  hero?: boolean;
}

/** Full-bleed editorial photograph with a bottom-left lockup (home page) */
export function LookbookBand({ id, look, crop, eyebrow, title, href, cta, hero = false }: Props) {
  const Heading = hero ? "h1" : "h2";
  const rise = hero ? "rise" : "";
  return (
    <section
      aria-labelledby={id}
      className={`on-dark group relative isolate flex min-h-[85svh] w-full items-end overflow-hidden bg-taupe text-silk [--rise:16px] lg:pointer-fine:min-h-[92vh] ${
        hero ? "-mt-[5.0625rem]" : ""
      }`}
    >
      <HeroDrift>
        <Image
          src={look.src}
          alt={`Styling image: ${look.alt}`}
          fill
          sizes="100vw"
          preload={hero}
          fetchPriority={hero ? "high" : undefined}
          className={`object-cover object-top transition-transform duration-900 ease-atelier motion-safe:group-hover:scale-[1.03] ${crop}`}
        />
      </HeroDrift>
      {hero && <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-ink/75 via-ink/55 to-transparent" />}
      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink/70 via-ink/40 to-transparent" />
      <div className="absolute inset-0 bg-radial-[at_0%_80%] from-ink/60 to-transparent to-60%" />
      <div className="shell relative pt-40 pb-10 lg:pb-16">
        <Reveal className={rise}>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <Reveal delay={120} className={`${rise} [animation-delay:120ms]`}>
          <Heading id={id} className="mt-4 max-w-2xl text-[clamp(2.75rem,5vw,4.5rem)] leading-[1.04] tracking-[-0.015em]">
            {title}
          </Heading>
        </Reveal>
        <Reveal
          delay={240}
          className={`${rise} mt-5 flex flex-wrap items-center justify-between gap-x-8 text-sm [animation-delay:240ms]`}
        >
          <Link href={href} className="inline-flex min-h-11 items-center">
            <span className="link-line">{cta}</span>
          </Link>
          <p className="text-xs">Styling image, weave differs</p>
        </Reveal>
      </div>
    </section>
  );
}
