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
```

## Deploying

Every push to `main` builds and publishes the site through GitHub Actions (`.github/workflows/pages.yml`). Follow a run, or start one by hand, in the repository's Actions tab. If a build fails, the previous version stays live.

For the WhatsApp number on the live site, add a repository variable named `NEXT_PUBLIC_WHATSAPP_NUMBER` (Settings > Secrets and variables > Actions > Variables), then run the workflow again.

See [CLAUDE.md](CLAUDE.md) for structure, design tokens and what is still a placeholder.
