import Link from "next/link";
import { FoldedCloth } from "@/components/FoldedCloth";
import { HeroDrift } from "@/components/HeroDrift";
import { LookbookGrid } from "@/components/ProductCard";
import { PairingFeature } from "@/components/PairingFeature";
import { Reveal } from "@/components/Reveal";
import { TwoFaces } from "@/components/TwoFaces";
import SplitText from "@/components/react-bits/SplitText";
import { STORIES } from "@/data/content";
import { getProductById } from "@/data/products";

const CRAFT = [
  {
    title: "A cloth with no wrong side",
    body: (
      <>
        In Teknik Tapuk, the metallic weft is finished on both faces. The cloth is <i lang="ms">boleh dipakai luar dan dalam</i>:
        it can be worn with either side showing, and the blossom that is gold on one face is drawn in the ground colour on the other.
      </>
    ),
  },
  {
    title: "Counted in 30 Sifir Khas",
    body: "Nothing is printed or traced. The weaver counts threads by the 30 Sifir Khas method and lifts them by hand, row after row, so each motif lands where it should across the full width of the cloth.",
  },
  {
    title: "Four to seven months on the loom",
    body: "Our most ceremonial pieces stay with one artisan for four to seven months. We take on only as many as our weavers can finish properly, and we tell you the timeline before you commit.",
  },
];

/** Two 60/40 pairs, opening on the piece that takes longest to weave */
const FEATURED = ["str-005", "str-001", "str-003", "str-004"].flatMap((id) => getProductById(id) ?? []);

export default function HomePage() {
  const [lead, ...others] = STORIES;
  return (
    <>
      <section className="grid lg:min-h-[min(54rem,calc(100dvh-7.5rem))] lg:grid-cols-[11fr_9fr]">
        <div className="flex flex-col justify-between gap-12 px-[clamp(1.25rem,4vw,3rem)] pt-10 pb-14 lg:gap-16 lg:py-20 lg:pl-[max(clamp(1.25rem,4vw,3rem),calc(100%/1.1-39rem))]">
          <p className="rise eyebrow text-taupe">Est. 1991 &middot; Belawai, Mukah</p>
          <div className="max-w-xl">
            {/* SplitText hides its text until it is ready to animate */}
            <noscript>
              <style>{".split-parent { visibility: visible !important }"}</style>
            </noscript>
            <SplitText
              tag="h1"
              text="Woven to be worn on both sides"
              splitType="words"
              effect="blur"
              trigger="load"
              delay={70}
              duration={0.9}
              textAlign="left"
              className="text-[clamp(2.75rem,5vw,4.5rem)] leading-[1.04] tracking-[-0.015em]"
            />
            <p className="rise mt-6 max-w-md [animation-delay:120ms] leading-relaxed text-taupe lg:mt-7">
              Since 1991, the weavers of Kampung Kuala Rajang have made Sarawak songket by hand, using reversible{" "}
              <i lang="ms">Teknik Tapuk</i> to finish the cloth as finely inside as out.
            </p>
            <p className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm [animation-delay:120ms] lg:mt-10 lg:gap-x-8">
              <Link href="/shop" className="btn btn-primary px-6 lg:px-7">
                Shop the collection
              </Link>
              <Link href="#warisan" className="link-line">
                Read about the craft
              </Link>
            </p>
          </div>
        </div>
        <div
          role="img"
          aria-label="Maroon songket scattered with gold blossoms, one corner turned back to show a gold reverse with maroon blossoms"
          className="relative aspect-4/5 overflow-hidden bg-linen lg:aspect-auto"
        >
          <HeroDrift>
            <FoldedCloth
              pattern="bunga-tabur"
              ground="#43171F"
              thread="#C9A562"
              span={130}
              fold={48}
              animate
              className="absolute inset-0"
            />
          </HeroDrift>
        </div>
      </section>

      <section aria-labelledby="collection" className="shell py-20 lg:py-28">
        <Reveal className="mb-12 grid gap-6 lg:mb-20 lg:grid-cols-5 lg:gap-x-16">
          <h2 id="collection" className="text-4xl sm:text-5xl lg:col-span-3">
            The collection
          </h2>
          <p className="max-w-md leading-relaxed text-taupe lg:col-span-2">
            Six pieces, from an everyday sampin to a full wedding set. Turn through each one to see the drape, the weave and how it is
            worn.
          </p>
        </Reveal>
        <LookbookGrid products={FEATURED} />
        <Reveal className="mt-16 lg:mt-24">
          <Link href="/shop" className="link-line text-sm">
            View all six pieces
          </Link>
        </Reveal>
      </section>

      <section aria-labelledby="pairing" className="border-t border-gold/30">
        <Reveal className="shell py-20 lg:py-28">
          <PairingFeature />
        </Reveal>
      </section>

      <section id="warisan" aria-labelledby="warisan-title" className="bg-linen py-20 lg:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[3fr_2fr] lg:gap-24">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <TwoFaces />
          </Reveal>
          <div>
            <Reveal>
              <h2 id="warisan-title" className="text-4xl leading-[1.08] sm:text-5xl">
                Warisan Kampung Kuala Rajang
              </h2>
              <p className="mt-6 max-w-prose leading-relaxed text-taupe">
                Our looms stand in Belawai, Mukah, on the Melanau coast of Sarawak. The work is slow, and most of it is arithmetic.
              </p>
            </Reveal>
            <div className="mt-12 max-w-prose divide-y divide-gold/30 border-t border-gold/30">
              {CRAFT.map((c) => (
                <Reveal key={c.title} className="py-8">
                  <h3 className="text-2xl">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-taupe">{c.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="stories" className="shell py-20 lg:py-28">
        <h2 id="stories" className="text-2xl">
          Collector &amp; bridal stories
        </h2>
        <div className="mt-10 grid gap-14 lg:mt-14 lg:grid-cols-[3fr_2fr] lg:gap-24">
          <Reveal>
            <Story {...lead} large />
          </Reveal>
          <div className="space-y-12 max-lg:border-t max-lg:border-gold/30 max-lg:pt-12 lg:border-l lg:border-gold/30 lg:pl-16">
            {others.map((s) => (
              <Reveal key={s.who}>
                <Story {...s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Story({ quote, who, piece, large = false }: (typeof STORIES)[number] & { large?: boolean }) {
  return (
    <figure>
      <blockquote className={`font-serif ${large ? "text-3xl leading-[1.2] sm:text-[2.75rem]" : "text-2xl leading-snug"}`}>“{quote}”</blockquote>
      <figcaption className={`text-sm text-taupe ${large ? "mt-8" : "mt-4"}`}>
        <span className="block text-ink">{who}</span>
        {piece}
      </figcaption>
    </figure>
  );
}
