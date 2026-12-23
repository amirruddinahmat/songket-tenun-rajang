@AGENTS.md

# Songket Tenun Rajang storefront

E-commerce storefront for a Melanau-Sarawak handloom house. Next.js 16 App Router, TypeScript, Tailwind v4 (tokens in CSS, no `tailwind.config`). Prices are MYR only.

Run `npm run lint` and `npm run build` before finishing any change.

## Hosting

Static export (`output: "export"`) on GitHub Pages: https://amirruddinahmat.github.io/songket-tenun-rajang/. Every push to `main` goes live through `.github/workflows/pages.yml`.

- There is no server: no route handlers that read the request, server actions, `searchParams` props, redirects, headers or image resizing. Images are served as uploaded, so compress them first.
- The site lives under `basePath`, set once in `next.config.ts`. `next/link` and the router add it themselves. Any path to a file in `public/` must go through `asset()` in `lib/asset.ts`, or it will 404 on the live site.
- Local dev is at http://localhost:3000/songket-tenun-rajang. `next start` does not work with a static export.
- `vercel.json` only stops Vercel from building this repository.

## Structure

```
app/
  layout.tsx               fonts, BagProvider, Header, Footer, BagDrawer
  page.tsx                 home: hero, collection, #warisan craft story, testimonials
  shop/page.tsx            static shell; its HTML holds the unfiltered catalogue
  products/[slug]/page.tsx product page (static, from generateStaticParams)
  care/page.tsx            Songket Care Guide
  globals.css              colour and font tokens, .shell .btn .link .field, dialog sheets, hero fold
components/
  Sheet.tsx                native <dialog> wrapper used by EVERY drawer and modal
  BrandLogo.tsx            crest + wordmark: variant full | header | monogram
  WovenTexture.tsx         SVG cloth: drape | macro, with an optional reverse face
  FoldedCloth.tsx          cloth with a corner turned back to its reverse (hero, macro view)
  ProductImage.tsx         one view of a product: cloth photo or illustration, or the styling images
  ProductGallery.tsx       three-view slider: arrows, touch swipe, hairline progress
  AttireStudio.tsx         AttireStudio (beside purchase controls), LookToggle (on view 3), PairingPalette (under the picture)
  ProductCard.tsx          card, ProductGrid (3 columns, shop), LookbookGrid (60/40 pairs, home)
  ShopCatalogue.tsx        /shop: filters, sort and search, applied in the browser from the URL params category, availability, sort, q
  PairingFeature.tsx       home spread that opens on the worn view
  TwoFaces.tsx             luar / dalam toggle
  Reveal.tsx               fade-up wrapper around useEditorialReveal
  SmoothScroll.tsx         Lenis smooth wheel scrolling, mounted once in layout.tsx
  HeroDrift.tsx            GSAP ScrollTrigger: hero cloth lags slightly as the page scrolls (home only)
  react-bits/              components copied from reactbits.dev, unedited, with their licence. SplitText: hero heading
  ProductDetail.tsx        gallery + studio + purchase controls + mobile sticky bar
  BagDrawer.tsx, CheckoutForm.tsx   bag > checkout > done, all mock
hooks/useEditorialReveal.ts one-time fade-up on scroll
hooks/useAttire.ts         look and fabric tone state
context/BagContext.tsx     bag state
data/products.ts           catalogue, categories, search
data/shipping.ts           free-shipping threshold, regions, fees
data/content.ts            care guide, testimonials
lib/weave.ts               counted-thread motif drafts (1 unit = 1 thread)
lib/media.ts               photoFor(product, view)
lib/asset.ts               asset(path): adds the basePath to files in public/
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

`id`, `slug`, `name`, `price` (whole MYR), `category`, `motif`, `weaveTechnique`, `dimensions` (null = unconfirmed), `leadTime` (null = no weaving wait), `availability` (`Ready Stock` | `Made to Order`), `description`, `reversible`, `threads` (first is default), `placeholder` `{ pattern, ground }`, `attire` (fabric swatches, first is the tonal default, `pick: true` shows "Atelier Pick"), `media` (`{ drape, macro }` paths).

- To add a motif: add its key to `WeavePattern` and a draft to `DRAFTS` in `lib/weave.ts`.
- `id` is stored in customers' bags, so never reuse or rename one.

## Product photographs

All in `public/images/products/`.

**Worn on figure (view 3): styling images, shared by category.** Mapped in `LOOKS` in `data/products.ts`, read with `looksFor(product)`; the first is the default.

| Category | Image |
| --- | --- |
| Sampin | `model-baju-melayu.jpg.JPEG` |
| Kain Sarung | `model-baju-kurung.jpg.JPEG`, toggle to `model-kebaya-selendang.jpg.JPEG` |
| Selendang | `model-kebaya-selendang.jpg.JPEG` |
| Bridal & Bespoke | groom `model-baju-melayu.jpg.JPEG`, bride `model-kebaya-selendang.jpg.JPEG` |

- File names are case-sensitive and really do end in `.jpg.JPEG`.
- The songket in them is not the piece on sale, so keep the "Styling image, weave differs" tag and the note in the studio.
- Their embedded C2PA credentials mark them as AI-generated (`trainedAlgorithmicMedia`). Do not describe them on the site as photographs of real customers, models or pieces.
- Never tint or recolour them. Fabric swatches are a reference; the studio previews a tone beside the piece's own weave instead.
- The baju Melayu pictured has a standing collar (Cekak Musang), with the sampin tied over the shirt.

**Full drape and macro weave (views 1 and 2): one per piece.** Add `[slug]-drape.webp` and `[slug]-macro.webp`, then restart `npm run dev` or rebuild. Until a file exists its woven illustration shows, with no 404: `next.config.ts` lists the folder at start-up and `lib/media.ts` reads that list.

Every gallery frame is 3:4, matching the photographs, so nothing is cropped. Supply 3:4 portraits at least 1600 px wide.

## Motion

Controls answer quickly; cloth and images move slowly.

| Token | Value | Use |
| --- | --- | --- |
| `--ease-atelier` / `ease-atelier` | `cubic-bezier(0.22, 1, 0.36, 1)` | every transition |
| `--duration-ui` / `duration-200` | 200ms | hover and selected states of buttons, links, tabs, swatches, arrows |
| `--duration-press` | 160ms | `scale: 0.98` on press: `.btn` and `.press` (icon buttons, steppers, thread chips) |
| `--duration-sheet` | 450ms | drawers, search, menu, modal and their blurred backdrop opening. `EXIT_MS` in `Sheet.tsx` must stay longer |
| `--duration-sheet-exit` | 300ms | the same sheets closing: exits are quicker than entrances |
| `duration-500` | 500ms | gallery slide, cross-fade between views and looks, fabric tone preview |
| `duration-800` | 800ms | `scale-[1.03]` image zoom on hover |
| 900ms | in `globals.css` | reveal: opacity and 14px rise, once |

Text calls to action use `.link-line` (line redraws on hover), navigation and titles use `.link-quiet` (line appears on hover), small inline controls use `.link`. Hover effects in `globals.css` sit inside `@media (hover: hover) and (pointer: fine)` (Tailwind's `hover:` already does this). Accordions open with `::details-content` where supported. The bag count pops (`.pop`, remounted by `key`). No springs. `prefers-reduced-motion` turns everything off, including Lenis, GSAP and SplitText.

GSAP is imported only by home page components, so other pages do not download it. Prefer CSS and `Reveal`; use GSAP only for scroll-linked movement. New React Bits components go in `components/react-bits/` and must suit the quiet mood: no glitch, particle, cursor or bounce effects.

Status labels and eyebrows use `.eyebrow` (11px tracked capitals). The availability badge has a square silk plate over pictures and none (`plain`) on the page.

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
- Drape and macro photographs of each piece. The styling images are AI-generated and 864 px wide: replace with real photography of the pieces when available.
- Thread options, ground colours, attire swatches and product descriptions need the workshop's approval.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` is unset (it is a repository variable on GitHub), so WhatsApp asks the visitor to choose a contact.
- Checkout and newsletter submit nowhere; both say so on screen.
