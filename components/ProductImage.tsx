import Image from "next/image";
import type { Product, ProductImage as Img, ThreadOption } from "@/data/products";
import { WovenTexture } from "./WovenTexture";

interface Props {
  product: Product;
  image: Img;
  thread?: ThreadOption;
  /** Textile tag naming the motif and weave (placeholders only) */
  tag?: boolean;
  sizes?: string;
  className?: string;
}

/** Fills its positioned parent with the photograph, or the woven placeholder until there is one. */
export function ProductImage({
  product,
  image,
  thread = product.threads[0],
  tag = false,
  sizes = "(min-width: 64rem) 33vw, 100vw",
  className = "",
}: Props) {
  const alt = `${product.name}: ${image.label.toLowerCase()}`;
  if (image.src) {
    return <Image src={image.src} alt={alt} fill sizes={sizes} className={`object-cover ${className}`} />;
  }
  return (
    <div role="img" aria-label={alt} className={`absolute inset-0 ${className}`}>
      <WovenTexture
        pattern={product.placeholder.pattern}
        ground={product.placeholder.ground}
        thread={thread.hex}
        view={image.view}
        className="size-full"
      />
      {tag && (
        <p className="absolute bottom-0 left-0 max-w-[85%] bg-silk px-3 py-2 text-xs leading-snug text-taupe">
          <span className="block text-ink">{product.motif}</span>
          {product.weaveTechnique}
        </p>
      )}
    </div>
  );
}
