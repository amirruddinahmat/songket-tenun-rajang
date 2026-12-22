import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Accordion } from "@/components/Accordion";
import { ProductGrid } from "@/components/ProductCard";
import { ProductDetail } from "@/components/ProductDetail";
import { CARE_GUIDE } from "@/data/content";
import { CATEGORIES, getProduct, leadTimeLabel, products } from "@/data/products";
import { FREE_SHIPPING_THRESHOLD } from "@/data/shipping";
import { formatRM } from "@/lib/format";

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product ? { title: product.name, description: product.description } : {};
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const category = CATEGORIES.find((c) => c.name === product.category);
  const others = [
    ...products.filter((p) => p.category === product.category),
    ...products.filter((p) => p.category !== product.category),
  ]
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const specs = [
    ["Motif", product.motif],
    ["Weave", product.weaveTechnique],
    ["Dimensions", product.dimensions ?? "Confirmed with you on enquiry"],
    ["Availability", product.availability],
    ["Lead time", leadTimeLabel(product)],
  ];

  return (
    <div className="shell py-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-taupe">
        <ol className="flex flex-wrap gap-x-2">
          <li>
            <Link href="/shop" className="hover:text-ink hover:underline">
              Shop
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/shop?category=${category?.slug}`} className="hover:text-ink hover:underline">
              {product.category}
            </Link>
          </li>
        </ol>
      </nav>

      <ProductDetail key={product.id} product={product}>
        <div className="mt-10 border-t border-gold/30">
          <Accordion title="Weave & 30 Sifir Specs" open>
            <dl className="grid grid-cols-[7rem_1fr] gap-y-2.5">
              {specs.map(([term, value]) => (
                <div key={term} className="contents">
                  <dt>{term}</dt>
                  <dd className="text-ink tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5">
              30 Sifir Khas is our thread-counting method. The weaver counts and lifts the threads for every row by hand to place the
              motif.
              {product.reversible && " This piece is finished on both faces, so it can be worn with either side showing."}
            </p>
          </Accordion>
          <Accordion title="Songket Care & Storage Guide">
            <dl className="space-y-4">
              {CARE_GUIDE.map((c) => (
                <div key={c.title}>
                  <dt className="font-medium text-ink">{c.title}</dt>
                  <dd className="mt-1">{c.body}</dd>
                </div>
              ))}
            </dl>
          </Accordion>
          <Accordion title="Insured Delivery & Lead Times">
            <p>
              {product.availability === "Made to Order"
                ? `This piece is woven after you order. Please allow ${product.leadTime?.toLowerCase()} before dispatch.`
                : `This piece is in stock.${product.leadTime ? ` If it sells before you order, a new one takes ${product.leadTime.toLowerCase()} to weave.` : ""}`}
            </p>
            <p className="mt-3 tabular-nums">
              Every parcel travels by insured courier. Delivery is complimentary across Semenanjung, Sabah and Sarawak on orders above{" "}
              {formatRM(FREE_SHIPPING_THRESHOLD)}; below that, the fee is shown at checkout.
            </p>
          </Accordion>
        </div>
      </ProductDetail>

      <section aria-labelledby="more" className="mt-20 border-t border-gold/30 pt-20 lg:mt-28 lg:pt-28">
        <h2 id="more" className="mb-10 text-4xl">
          More from the loom
        </h2>
        <ProductGrid products={others} />
      </section>
    </div>
  );
}
