import Link from "next/link";
import { FoldedCloth } from "@/components/FoldedCloth";
import { ProductGrid } from "@/components/ProductCard";
import { TwoFaces } from "@/components/TwoFaces";
import { STORIES } from "@/data/content";
import { products } from "@/data/products";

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

export default function HomePage() {
  return (
    <>
      <section className="grid lg:min-h-[min(46rem,calc(100dvh-7.5rem))] lg:grid-cols-2">
        <div className="flex items-center px-[clamp(1.25rem,4vw,3rem)] py-14 lg:py-20 lg:pl-[max(clamp(1.25rem,4vw,3rem),calc(100%-39rem))]">
          <div className="max-w-xl">
            <h1 className="text-[clamp(3rem,6.4vw,5.5rem)] leading-[0.98] tracking-[-0.02em]">
              Woven to be worn on both sides
            </h1>
            <p className="mt-7 max-w-md text-base leading-relaxed text-taupe sm:text-lg">
              Since 1991, the weavers of Kampung Kuala Rajang have made Sarawak songket by hand, using reversible{" "}
              <i lang="ms">Teknik Tapuk</i> to finish the cloth as finely inside as out.
            </p>
            <Link href="/shop" className="btn btn-primary mt-9">
              Explore the Collection
            </Link>
          </div>
        </div>
        <FoldedCloth className="aspect-square bg-linen lg:aspect-auto" />
      </section>

      <section aria-labelledby="collection" className="shell py-20 lg:py-28">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 lg:mb-14">
          <h2 id="collection" className="text-4xl sm:text-5xl">
            The collection
          </h2>
          <Link href="/shop" className="link text-sm">
            Shop all pieces
          </Link>
        </div>
        <ProductGrid products={products} />
      </section>

      <section id="warisan" aria-labelledby="warisan-title" className="bg-linen py-20 lg:py-28">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <TwoFaces />
          </div>
          <div className="lg:py-6">
            <h2 id="warisan-title" className="text-4xl leading-[1.05] sm:text-6xl">
              Warisan Kampung Kuala Rajang
            </h2>
            <p className="mt-6 max-w-prose leading-relaxed text-taupe">
              Our looms stand in Belawai, Mukah, on the Melanau coast of Sarawak. The work is slow, and most of it is arithmetic.
            </p>
            <div className="mt-12 max-w-prose divide-y divide-gold/50 border-t border-gold/50">
              {CRAFT.map((c) => (
                <div key={c.title} className="py-8">
                  <h3 className="text-2xl sm:text-3xl">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-taupe">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="stories" className="shell py-20 lg:py-28">
        <h2 id="stories" className="text-4xl sm:text-5xl">
          Collector &amp; bridal stories
        </h2>
        <ul className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-3 lg:gap-12">
          {STORIES.map((s) => (
            <li key={s.who}>
              <figure className="flex h-full flex-col border-t border-gold pt-6">
                <blockquote className="font-serif text-2xl leading-snug">“{s.quote}”</blockquote>
                <figcaption className="mt-auto pt-6 text-sm text-taupe">
                  <span className="block text-ink">{s.who}</span>
                  {s.piece}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
