"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { useBag } from "@/context/BagContext";
import { NAV_LINKS } from "@/lib/nav";
import { BrandLogo } from "./BrandLogo";
import { SearchSheet } from "./SearchSheet";
import { CloseButton, Sheet } from "./Sheet";

const icon = {
  viewBox: "0 0 24 24",
  className: "size-5.5",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  "aria-hidden": true,
} as const;

const onScroll = (notify: () => void) => {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
};

export function Header() {
  const scrolled = useSyncExternalStore(onScroll, () => window.scrollY > 60, () => false);
  // the home page opens on a photograph that runs under the header
  const overPhoto = usePathname() === "/" && !scrolled;
  const { count, openBag, isOpen } = useBag();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const button = "press relative grid size-11 shrink-0 place-items-center";

  return (
    <>
      <p className="on-dark bg-forest px-4 py-2.5 text-center text-xs leading-relaxed tracking-[0.02em] text-silk">
        <span className="sm:hidden">Complimentary insured courier above RM&nbsp;1,500</span>
        <span className="max-sm:hidden">
          Complimentary insured courier across Semenanjung, Sabah &amp; Sarawak on orders above RM&nbsp;1,500
        </span>
      </p>
      <header
        className={`sticky top-0 z-30 border-b transition-colors duration-400 ease-atelier ${
          scrolled ? "border-gold/30 bg-silk/95 backdrop-blur-sm" : "border-transparent bg-transparent"
        } ${overPhoto ? "on-dark text-silk" : "text-ink"}`}
      >
        <div className="shell flex h-20 items-center justify-between gap-1 lg:gap-4">
          <button
            type="button"
            className={`${button} -ml-2.5 lg:hidden`}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menu}
            onClick={() => setMenu(true)}
          >
            <svg {...icon}>
              <path d="M3 8h18M3 16h18" />
            </svg>
          </button>

          <Link href="/" className="flex min-h-11 items-center">
            <BrandLogo variant="header" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-4 text-[0.8125rem] xl:gap-7">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block py-3 whitespace-nowrap"
                  >
                    <span className="link-quiet">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="-mr-2.5 flex">
            <button
              type="button"
              className={button}
              aria-label="Search"
              aria-haspopup="dialog"
              aria-expanded={search}
              onClick={() => setSearch(true)}
            >
              <svg {...icon}>
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m15.5 15.5 5 5" />
              </svg>
            </button>
            <button
              type="button"
              className={button}
              aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
              aria-haspopup="dialog"
              aria-expanded={isOpen}
              onClick={openBag}
            >
              <svg {...icon}>
                <path d="M4.5 8h15l1 13h-17zM8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5" />
              </svg>
              {count > 0 && (
                <span
                  key={count}
                  aria-hidden="true"
                  className="pop absolute top-1 right-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-forest px-1 text-[0.6875rem] leading-none text-silk tabular-nums"
                >
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <Sheet open={menu} onClose={() => setMenu(false)} label="Menu" side="left">
        <div className="flex h-full flex-col overflow-y-auto px-6 py-3">
          <div className="flex justify-end">
            <CloseButton onClick={() => setMenu(false)} label="Close menu" />
          </div>
          <nav aria-label="Mobile">
            <ul className="divide-y divide-gold/30">
              {[...NAV_LINKS, { href: "/care", label: "Songket Care Guide" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-4 font-serif text-2xl" onClick={() => setMenu(false)}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Sheet>
      <SearchSheet open={search} onClose={() => setSearch(false)} />
    </>
  );
}
