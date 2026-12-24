import Link from "next/link";
import { CATEGORY_LINKS } from "@/lib/nav";
import { BrandLogo } from "./BrandLogo";
import { Newsletter } from "./Newsletter";

const linkClass = "inline-block py-1.5 text-silk/75 transition-colors duration-200 ease-atelier hover:text-silk";

export function Footer() {
  return (
    <footer className="on-dark bg-forest text-silk">
      <div className="flex justify-center px-5 pt-20 pb-4 lg:pt-28">
        <BrandLogo variant="full" />
      </div>
      <div className="shell grid gap-x-12 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr] lg:py-20">
        <div>
          <h2 className="text-xl">Kampung Kuala Rajang</h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-silk/75">
            Our workshop is in Belawai, Tanjung Manis, where the Rajang meets the sea. We have woven songket by hand here since 1991.
          </p>
          <Link href="/#warisan" className="link-line mt-4 inline-block text-sm">
            Read the workshop story
          </Link>
        </div>
        <nav aria-label="Collection">
          <h2 className="text-xl">Collection</h2>
          <ul className="mt-2 text-sm">
            {[{ href: "/shop", label: "Shop All" }, ...CATEGORY_LINKS].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Guides">
          <h2 className="text-xl">Guides</h2>
          <ul className="mt-2 text-sm">
            <li>
              <Link href="/care" className={linkClass}>
                Songket Care Guide
              </Link>
            </li>
            <li>
              <Link href="/#warisan" className={linkClass}>
                The Craft
              </Link>
            </li>
          </ul>
        </nav>
        <Newsletter />
      </div>
      <div className="shell">
        <p className="border-t border-gold/30 py-6 text-xs text-silk/75">
          © {new Date().getFullYear()} Songket Tenun Rajang. All prices in Malaysian Ringgit (MYR).
        </p>
      </div>
    </footer>
  );
}
