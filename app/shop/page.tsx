import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalogue, ShopFromUrl } from "@/components/ShopCatalogue";

/** ShopCatalogue renders the title, because it depends on the category in the URL. Link previews read openGraph. */
export const metadata: Metadata = { title: null, openGraph: { title: "Shop all | Songket Tenun Rajang" } };

/** The exported HTML holds the whole catalogue; filters apply in the browser. */
export default function ShopPage() {
  return (
    <Suspense fallback={<ShopCatalogue />}>
      <ShopFromUrl />
    </Suspense>
  );
}
