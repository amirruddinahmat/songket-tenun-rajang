"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, searchProducts, type Availability } from "@/data/products";
import { ProductGrid } from "./ProductCard";
import { SortSelect } from "./SortSelect";

const AVAILABILITY: { slug: string; name: Availability }[] = [
  { slug: "ready-stock", name: "Ready Stock" },
  { slug: "made-to-order", name: "Made to Order" },
];

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "RM: Low to High" },
  { value: "price-desc", label: "RM: High to Low" },
];

/** The catalogue for the filters in the address bar */
export function ShopFromUrl() {
  return <ShopCatalogue params={useSearchParams()} />;
}

/** Filters live in the URL, so every view can be shared. Unknown values are ignored. */
export function ShopCatalogue({ params }: { params?: Pick<URLSearchParams, "get"> }) {
  const category = CATEGORIES.find((c) => c.slug === params?.get("category"));
  const availability = AVAILABILITY.find((a) => a.slug === params?.get("availability"));
  const sort = SORTS.find((s) => s.value === params?.get("sort"))?.value ?? "featured";
  const q = params?.get("q")?.trim() ?? "";

  const current = { category: category?.slug, availability: availability?.slug, sort, q };
  const href = (change: Partial<typeof current>) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries({ ...current, ...change })) {
      if (value && value !== "featured") params.set(key, value);
    }
    const query = params.toString();
    return query ? `/shop?${query}` : "/shop";
  };

  const results = searchProducts(q).filter(
    (p) => (!category || p.category === category.name) && (!availability || p.availability === availability.name),
  );
  if (sort === "price-asc") results.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") results.sort((a, b) => b.price - a.price);

  /** One line of filters; on a phone it scrolls sideways, edge to edge, instead of wrapping */
  const scrollRow =
    "-mx-[clamp(1.25rem,4vw,3rem)] overflow-x-auto px-[clamp(1.25rem,4vw,3rem)] [scrollbar-width:none] lg:mx-0 lg:px-0";

  const filterLink = (label: string, active: boolean, to: string) => (
    <li key={label}>
      <Link
        href={to}
        replace
        scroll={false}
        aria-current={active ? "true" : undefined}
        className="flex min-h-11 items-center border-b-2 border-transparent text-sm whitespace-nowrap text-taupe transition-colors duration-200 ease-atelier hover:text-ink aria-current:border-gold aria-current:text-ink"
      >
        {label}
      </Link>
    </li>
  );

  return (
    <div className="shell py-12 lg:py-16">
      <title>{`${category?.name ?? "Shop all"} | Songket Tenun Rajang`}</title>
      <h1 className="text-4xl sm:text-5xl">{category?.name ?? "The collection"}</h1>
      {q && (
        <p className="mt-4 text-taupe">
          Results for “{q}”.{" "}
          <Link href={href({ q: "" })} className="link">
            Clear search
          </Link>
        </p>
      )}

      <div className="mt-8 border-y border-gold/30 lg:mt-12">
        <nav aria-label="Filter by category" className={scrollRow}>
          <ul className="flex gap-x-7">
            {filterLink("All", !category, href({ category: undefined }))}
            {CATEGORIES.map((c) => filterLink(c.name, c === category, href({ category: c.slug })))}
          </ul>
        </nav>
        <nav aria-label="Filter by availability" className={`border-t border-gold/30 ${scrollRow}`}>
          <ul className="flex gap-x-7">
            {filterLink("Any availability", !availability, href({ availability: undefined }))}
            {AVAILABILITY.map((a) => filterLink(a.name, a === availability, href({ availability: a.slug })))}
          </ul>
        </nav>
      </div>

      <div className="mt-4 mb-8 flex items-center justify-between gap-6">
        <p role="status" className="text-sm text-taupe tabular-nums">
          {results.length} {results.length === 1 ? "piece" : "pieces"}
        </p>
        <SortSelect value={sort} options={SORTS.map((s) => ({ ...s, href: href({ sort: s.value }) }))} />
      </div>

      {results.length > 0 ? (
        <>
          <h2 className="sr-only">Pieces</h2>
          <ProductGrid products={results} />
        </>
      ) : (
        <div className="max-w-md py-10">
          <h2 className="text-3xl">Nothing here at the moment.</h2>
          <p className="mt-3 leading-relaxed text-taupe">
            No piece matches these filters. Clear them to see everything we are weaving.
          </p>
          <Link href="/shop" className="btn btn-primary mt-6">
            Clear all filters
          </Link>
        </div>
      )}
    </div>
  );
}
