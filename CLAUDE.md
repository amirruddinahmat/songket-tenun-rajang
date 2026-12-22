@AGENTS.md

# Songket Tenun Rajang storefront

E-commerce storefront for a Melanau-Sarawak handloom house. Next.js 16 App Router, TypeScript, Tailwind v4 (tokens in CSS, no `tailwind.config`). Prices are MYR only.

Run `npm run lint` and `npm run build` before finishing any change.

## Structure

```
app/
  layout.tsx               fonts, BagProvider, Header, Footer, BagDrawer
  page.tsx                 home: hero, collection, #warisan craft story, testimonials
  shop/page.tsx            catalogue; filters are URL params: category, availability, sort, q
  products/[slug]/page.tsx product page (static, from generateStaticParams)
  care/page.tsx            Songket Care Guide
  globals.css              colour and font tokens, .shell .btn .link .field, dialog sheets, hero fold
components/
  Sheet.tsx                native <dialog> wrapper used by EVERY drawer and modal
  BrandLogo.tsx            crest + wordmark: variant full | header | monogram
  WovenTexture.tsx         SVG cloth: drape | macro, with an optional reverse face
  FoldedCloth.tsx          cloth with a corner turned back to its reverse (hero, macro view)
  WornFigure.tsx           layered SVG figure: outfit in any hex, songket over it
  ProductImage.tsx         one view of a product: photograph if it exists, otherwise illustration
  ProductGallery.tsx       three-view slider: arrows, touch swipe, hairline progress
  AttireStudio.tsx         AttireStudio (beside purchase controls) and AttireFrameControls (inside view 3)
  ProductCard.tsx          card, ProductGrid (3 columns, shop), LookbookGrid (60/40 pairs, home)
  PairingFeature.tsx       home spread with a live worn view
  TwoFaces.tsx             luar / dalam toggle
  Reveal.tsx               fade-up wrapper around useEditorialReveal
  ProductDetail.tsx        gallery + studio + purchase controls + mobile sticky bar
  BagDrawer.tsx, CheckoutForm.tsx   bag > checkout > done, all mock
hooks/useEditorialReveal.ts one-time fade-up on scroll
hooks/useAttire.ts         silhouette and fabric tone state
context/BagContext.tsx     bag state
data/products.ts           catalogue, categories, search
data/shipping.ts           free-shipping threshold, regions, fees
data/content.ts            care guide, testimonials
lib/weave.ts               counted-thread motif drafts (1 unit = 1 thread)
lib/media.ts               photoFor(product, view)
lib/format.ts, lib/whatsapp.ts, lib/nav.ts
```

## Design tokens

| Tailwind | Hex | Use |
| --- | --- | --- |
| `silk` | `#FAF8F3` | page background |
| `linen` | `#F1EDE4` | cards, alternate surfaces |
| `ink` | `#1A1816` | text |
| `taupe` | `#5C564E` | secondary text |
| `forest` | `#1F2D2A` | primary buttons, announcement bar, footer |
| `gold` | `#B08D57` | borders, dividers, pills. Never text on light surfaces (contrast is too low) |

- `font-serif` Cormorant Garamond (500/600) for headings, product names and quotes. `font-sans` Plus Jakarta Sans for everything else.
- Every price goes through `formatRM()` inside a `tabular-nums` element.
- Mood is quiet and museum-like: square corners, hairline rules, generous space. The cloth supplies the colour.
- Do not use gold gradients, countdown timers, discount pop-ups, star ratings or clip-art borders.

## Product schema (`data/products.ts`)

`id`, `slug`, `name`, `price` (whole MYR), `category`, `motif`, `weaveTechnique`, `dimensions` (null = unconfirmed), `leadTime` (null = no weaving wait), `availability` (`Ready Stock` | `Made to Order`), `description`, `reversible`, `threads` (first is default), `placeholder` `{ pattern, ground }`, `attire` (fabric swatches, first is the tonal default, `pick: true` shows "Atelier Pick"), `media` (`{ drape, macro, worn }` paths).

- To add a motif: add its key to `WeavePattern` and a draft to `DRAFTS` in `lib/weave.ts`.
- `id` is stored in customers' bags, so never reuse or rename one.

Silhouettes come from the category, in `silhouettesFor()`: Sampin = Teluk Belanga; Kain Sarung and Selendang = Baju Kurung or Kebaya; Bridal = groom or bride. The groom's sampin is worn *ikat dalam* (under the baju), as is customary with Teluk Belanga.

## Product photographs

Drop files into `public/images/products/`, named from the product slug, then restart `npm run dev` or rebuild:

```
[slug]-drape.webp   view 1, full textile drape
[slug]-macro.webp   view 2, macro weave
[slug]-worn.webp    view 3, worn on a figure
```

- 4:5 portrait, at least 1600 px wide. Any file not there falls back to its illustration, with no broken image or 404: `next.config.ts` lists the folder at start-up and `lib/media.ts` reads that list.
- Photographs do not recolour. In view 3 the photograph shows first, and choosing an outfit switches to the illustration.

## Motion

| Token | Value | Use |
| --- | --- | --- |
| `--ease-atelier` / `ease-atelier` | `cubic-bezier(0.22, 1, 0.36, 1)` | every transition |
| `--duration-sheet` | `450ms` | drawers, search, menu, modal and their blurred backdrop. `EXIT_MS` in `Sheet.tsx` must stay longer |
| `duration-500` | 500ms | colour and opacity |
| `duration-700` | 700ms | gallery slide |
| `duration-800` | 800ms | `scale-[1.03]` image zoom on hover |
| 900ms | in `globals.css` | reveal: opacity and 14px rise, once |

Text calls to action use `.link-line` (line redraws on hover), navigation and titles use `.link-quiet` (line appears on hover), small inline controls use `.link`. No springs or bounces. `prefers-reduced-motion` turns everything off.

## Layout

Sections use `py-20 lg:py-28`, splits are 60/40 (`lg:grid-cols-[3fr_2fr]`), dividers are 1px `border-gold/30`, image corners are square. Touch targets are at least 44px.

## Bag (`useBag()`)

`lines`, `count`, `subtotal`, `isOpen`, `openBag`, `closeBag`, `addItem(productId, threadId, qty?)` (also opens the drawer), `setQuantity(key, qty)`, `removeItem(key)`, `clearBag`.

- An external store read with `useSyncExternalStore`, saved in `localStorage` under `songket-tenun-rajang:bag:v1`, synced across tabs. The server snapshot is empty, so there is no hydration mismatch.
- Only product id, thread id and quantity are stored. Prices always come from the catalogue. A line's key is `productId:threadId`; quantity is capped at `MAX_QUANTITY`.

## Placeholders to resolve before launch

- Testimonials in `data/content.ts` are sample copy.
- Courier fees below RM 1,500 in `data/shipping.ts` are invented.
- Dimensions are unconfirmed for the selendang, Jong Sarat and bridal set.
- Product photographs (see above).
- Thread options, ground colours, attire swatches and product descriptions need the workshop's approval.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` is unset, so WhatsApp asks the visitor to choose a contact.
- Checkout and newsletter submit nowhere; both say so on screen.
