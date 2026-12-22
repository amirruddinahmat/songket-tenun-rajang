"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { searchProducts } from "@/data/products";
import { formatRM } from "@/lib/format";
import { ProductImage } from "./ProductImage";
import { CloseButton, Sheet } from "./Sheet";

export function SearchSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Sheet open={open} onClose={onClose} label="Search the collection" side="top">
      <SearchPanel onClose={onClose} />
    </Sheet>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const term = query.trim();
  const results = term ? searchProducts(term) : [];

  return (
    <div className="shell max-h-dvh overflow-y-auto py-6">
      <form
        role="search"
        className="flex items-center gap-3 border-b border-forest"
        onSubmit={(e) => {
          e.preventDefault();
          onClose();
          router.push(term ? `/shop?q=${encodeURIComponent(term)}` : "/shop");
        }}
      >
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search by name, motif or weave"
          placeholder="Search by name, motif or weave"
          className="min-h-14 min-w-0 flex-1 bg-transparent font-serif text-xl outline-none placeholder:text-taupe sm:text-3xl"
        />
        <button type="submit" className="link min-h-11 text-sm">
          Search
        </button>
        <CloseButton onClick={onClose} label="Close search" />
      </form>
      <p role="status" className="mt-4 text-sm text-taupe">
        {term && (results.length ? `${results.length} ${results.length === 1 ? "piece" : "pieces"}` : `Nothing matches “${term}”. Try a motif, such as Bunga Tabur.`)}
      </p>
      <ul className="mt-3 grid gap-x-8 md:grid-cols-2">
        {results.map((p) => (
          <li key={p.id} className="border-b border-gold/30">
            <Link href={`/products/${p.slug}`} onClick={onClose} className="flex items-center gap-4 py-3">
              <span className="relative block h-16 w-13 shrink-0 overflow-hidden">
                <ProductImage product={p} image={p.images[0]} sizes="4rem" />
              </span>
              <span className="flex-1 font-serif text-lg leading-tight">{p.name}</span>
              <span className="text-sm whitespace-nowrap tabular-nums">{formatRM(p.price)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
