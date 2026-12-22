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
  WovenTexture.tsx         SVG cloth: drape | macro | reverse
  ProductImage.tsx         photograph if image.src is set, otherwise WovenTexture
  ProductDetail.tsx        gallery + purchase controls + mobile sticky bar
  BagDrawer.tsx, CheckoutForm.tsx   bag > checkout > done, all mock
context/BagContext.tsx     bag state
data/products.ts           catalogue, categories, search
data/shipping.ts           free-shipping threshold, regions, fees
data/content.ts            care guide, testimonials
lib/weave.ts               counted-thread motif drafts (1 unit = 1 thread)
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

`id`, `slug`, `name`, `price` (whole MYR), `category`, `motif`, `weaveTechnique`, `dimensions` (null = unconfirmed), `leadTime` (null = no weaving wait), `availability` (`Ready Stock` | `Made to Order`), `description`, `reversible`, `threads` (first is default), `placeholder` `{ pattern, ground }`, `images` (`[drape, macro, reverse?]`).

- To add a photograph: put it in `public/` and set `src` on that image. Nothing else changes, but a photo does not recolour with the thread selector.
- To add a motif: add its key to `WeavePattern` and a draft to `DRAFTS` in `lib/weave.ts`.
- `id` is stored in customers' bags, so never reuse or rename one.

## Bag (`useBag()`)

`lines`, `count`, `subtotal`, `isOpen`, `openBag`, `closeBag`, `addItem(productId, threadId, qty?)` (also opens the drawer), `setQuantity(key, qty)`, `removeItem(key)`, `clearBag`.

- An external store read with `useSyncExternalStore`, saved in `localStorage` under `songket-tenun-rajang:bag:v1`, synced across tabs. The server snapshot is empty, so there is no hydration mismatch.
- Only product id, thread id and quantity are stored. Prices always come from the catalogue. A line's key is `productId:threadId`; quantity is capped at `MAX_QUANTITY`.

## Placeholders to resolve before launch

- Testimonials in `data/content.ts` are sample copy.
- Courier fees below RM 1,500 in `data/shipping.ts` are invented.
- Dimensions are unconfirmed for the selendang, Jong Sarat and bridal set.
- Thread options, ground colours and product descriptions need the workshop's approval.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` is unset, so WhatsApp asks the visitor to choose a contact.
- Checkout and newsletter submit nowhere; both say so on screen.
