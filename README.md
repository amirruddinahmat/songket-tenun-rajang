# Songket Tenun Rajang

Storefront for a heritage Sarawakian handloom house in Kampung Kuala Rajang, Belawai, Tanjung Manis.
Next.js (App Router), TypeScript and Tailwind CSS, exported as a static site.

Live at https://amirruddinahmat.github.io/songket-tenun-rajang/

```bash
npm install
npm run dev      # http://localhost:3000/songket-tenun-rajang
npm run build    # type-check and static export to out/
npm run lint
```

Optional `.env.local`:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=60XXXXXXXXX   # digits only
NEXT_PUBLIC_NEWSLETTER_ENDPOINT=https://formspree.io/f/XXXXXXXX   # form service URL, public: no secret keys
```

## Deploying

Every push to `main` builds and publishes the site through GitHub Actions (`.github/workflows/pages.yml`). Follow a run, or start one by hand, in the repository's Actions tab. If a build fails, the previous version stays live.

For the WhatsApp number on the live site, add a repository variable named `NEXT_PUBLIC_WHATSAPP_NUMBER` (Settings > Secrets and variables > Actions > Variables), then run the workflow again. The mailing list works the same way with `NEXT_PUBLIC_NEWSLETTER_ENDPOINT`; until it is set, the footer says the list opens soon.

See [CLAUDE.md](CLAUDE.md) for structure, design tokens and what is still a placeholder.
