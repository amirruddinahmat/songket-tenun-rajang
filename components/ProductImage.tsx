import Image from "next/image";
import { silhouettesFor, VIEWS, type Product, type ProductView, type SilhouetteId, type ThreadOption } from "@/data/products";
import { photoFor } from "@/lib/media";
import { FoldedCloth } from "./FoldedCloth";
import { WornFigure } from "./WornFigure";
import { WovenTexture } from "./WovenTexture";

interface Props {
  product: Product;
  view: ProductView;
  thread?: ThreadOption;
  /** Outfit for the worn view. `chosen` switches from the photograph to the recolourable illustration. */
  attire?: { silhouette: SilhouetteId; hex: string; chosen: boolean };
  /** Textile tag naming the motif and weave (illustrated cloth only) */
  tag?: boolean;
  sizes?: string;
  className?: string;
}

/** Fills its positioned parent with the photograph, or the atelier illustration until there is one. */
export function ProductImage({
  product,
  view,
  thread = product.threads[0],
  attire = { silhouette: silhouettesFor(product)[0].id, hex: product.attire[0].hex, chosen: false },
  tag = false,
  sizes = "(min-width: 64rem) 33vw, 100vw",
  className = "",
}: Props) {
  const alt = `${product.name}: ${VIEWS.find((v) => v.id === view)?.label.toLowerCase()}`;
  const photo = photoFor(product, view);
  if (photo && !(view === "worn" && attire.chosen)) {
    return <Image src={photo} alt={alt} fill sizes={sizes} draggable={false} className={`object-cover ${className}`} />;
  }

  const cloth = { ...product.placeholder, thread: thread.hex };
  return (
    <div role="img" aria-label={alt} className="absolute inset-0">
      <div className={`size-full ${className}`}>
        {view === "worn" ? (
          <div className="worn-backdrop size-full pt-[4%]">
            <WornFigure
              product={product}
              thread={thread}
              silhouette={attire.silhouette}
              attire={attire.hex}
              className="size-full"
            />
          </div>
        ) : view === "macro" && product.reversible ? (
          <FoldedCloth {...cloth} view="macro" fold={42} className="size-full bg-linen" />
        ) : (
          <WovenTexture {...cloth} view={view} className="size-full" />
        )}
      </div>
      {tag && view !== "worn" && (
        <p className="absolute bottom-0 left-0 max-w-[85%] bg-silk px-3 py-2 text-xs leading-snug text-taupe">
          <span className="block text-ink">{product.motif}</span>
          {product.weaveTechnique}
        </p>
      )}
    </div>
  );
}
