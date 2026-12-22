import Image from "next/image";
import { looksFor, VIEWS, type LookId, type Product, type ProductView, type ThreadOption } from "@/data/products";
import { photoFor } from "@/lib/media";
import { FoldedCloth } from "./FoldedCloth";
import { WovenTexture } from "./WovenTexture";

interface Props {
  product: Product;
  view: ProductView;
  thread?: ThreadOption;
  /** Which styling image the worn view shows. When given, the others are stacked behind for a cross-fade. */
  look?: LookId;
  /** Small label: motif and weave on cloth, "Styling image" on the worn view */
  tag?: boolean;
  sizes?: string;
  className?: string;
}

/** Fills its positioned parent with one view of a product. */
export function ProductImage({
  product,
  view,
  thread = product.threads[0],
  look,
  tag = false,
  sizes = "(min-width: 64rem) 33vw, 100vw",
  className = "",
}: Props) {
  const label = (title: string, detail: string) =>
    tag && (
      <p className="absolute bottom-0 left-0 max-w-[85%] bg-silk px-3 py-2 text-xs leading-snug text-taupe">
        <span className="block text-ink">{title}</span>
        {detail}
      </p>
    );

  if (view === "worn") {
    const looks = looksFor(product);
    const active = look ?? looks[0].id;
    return (
      <>
        {(look ? looks : looks.slice(0, 1)).map((l) => (
          <div
            key={l.id}
            aria-hidden={l.id !== active}
            className={`absolute inset-0 transition-opacity duration-500 ease-atelier ${l.id === active ? "" : "opacity-0"}`}
          >
            <Image
              src={l.src}
              alt={`Styling image: ${l.alt}`}
              fill
              sizes={sizes}
              quality={90}
              draggable={false}
              className={`object-cover object-top ${className}`}
            />
          </div>
        ))}
        {/* these are shared by a category, so they never show the exact piece */}
        {label("Styling image", "Weave differs")}
      </>
    );
  }

  const alt = `${product.name}: ${VIEWS.find((v) => v.id === view)?.label.toLowerCase()}`;
  const photo = photoFor(product, view);
  if (photo) {
    return <Image src={photo} alt={alt} fill sizes={sizes} draggable={false} className={`object-cover ${className}`} />;
  }

  const cloth = { ...product.placeholder, thread: thread.hex };
  return (
    <div role="img" aria-label={alt} className="absolute inset-0">
      <div className={`size-full ${className}`}>
        {view === "macro" && product.reversible ? (
          <FoldedCloth {...cloth} view="macro" fold={42} className="size-full bg-linen" />
        ) : (
          <WovenTexture {...cloth} view={view} className="size-full" />
        )}
      </div>
      {label(product.motif, product.weaveTechnique)}
    </div>
  );
}
