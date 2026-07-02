# anchor-ref-site

Public website and **Reference Project** for [Anchor](https://github.com/jon4ohio/anchor)—demonstrating adoption, coordination, and evidence contribution in practice.

**Framework docs:** [github.com/jon4ohio/anchor](https://github.com/jon4ohio/anchor)

This repository is the **product**. The landing website is a curated consumer of repository knowledge under [`anchor/`](anchor/).

---

## Get started

| I want to… | Go to |
|------------|-------|
| Learn what Anchor is | [Anchor README](https://github.com/jon4ohio/anchor) |
| Adopt Anchor on my project | [Adopt Anchor](https://github.com/jon4ohio/anchor/blob/main/docs/experience/04-building-your-own.md) |
| See this project's charter | [anchor/project.md](anchor/project.md) |
| Contribute observations | [Contributing Evidence](https://github.com/jon4ohio/anchor/blob/main/docs/experience/06-contributing-evidence.md) |
| Run the site locally | See [Quick start](#quick-start) below |

---

## Status

- **Release:** v0.2
- **Validation:** Open
- **Evidence Window:** Open

See [anchor/validation.md](anchor/validation.md) for current questions and participation.

---

## What this repository demonstrates

- **Repository as product** — project knowledge, releases, and evidence live in `anchor/`
- **Evidence over marketing** — validation status and open questions are observable on the landing page
- **Single source of truth** — the site surfaces excerpts from repository files, not duplicate copy
- **Composable capabilities** — companion projects are optional, documented in [docs/ecosystem.md](docs/ecosystem.md)

## Repository structure

```
anchor/           # Project knowledge (charter, validation, decisions, evidence, releases)
docs/             # Site documentation (ecosystem, product docs)
src/
├── app/          # Next.js App Router
├── components/   # UI and landing sections
└── lib/content/  # Build-time content loaders (reads anchor/ and docs/)
```

## Quick start

```bash
npm install
cp .env.example .env.local   # optional
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

Keep the terminal open while developing. If the browser shows `ERR_CONNECTION_REFUSED`, the dev server is not running — run `npm run dev` again.

## Deployment

This repository is a **public validation environment for Anchor**. Deployments serve validation—not the other way around. The repository remains the source of truth; Vercel is the current deployment platform.

| Branch | Environment | Purpose |
|--------|-------------|---------|
| `main` | Production Validation Environment | Released repository state |
| `feature/*` | Preview Validation Environment | Observation and review before release |

### First-time setup (Vercel)

1. Import the project in the [Vercel dashboard](https://vercel.com/new) → `jon4ohio/anchor-ref-site`
2. Confirm settings: Next.js, build command `npm run build`, production branch `main`
3. Enable **Preview Deployments** for all branches and PRs
4. Link locally:

```bash
npm install
npx vercel login
npx vercel link          # creates .vercel/ (gitignored, local only)
npx vercel pull          # downloads env vars to .env.local
```

5. Set `NEXT_PUBLIC_SITE_URL` in Vercel (production and preview) — drives Open Graph metadata in production

See [`.env.example`](.env.example) for optional overrides. All other `NEXT_PUBLIC_*` vars have sensible defaults.

### Local preview

**Quick dev** (no Vercel link needed):

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

**Platform-faithful preview** (after `vercel link` + `vercel pull`):

```bash
npm run dev:vercel           # uses Vercel env and routing
```

### Deploy

**GitHub auto-deploy** (primary): pushes to `main` update the Production Validation Environment; PRs and branch pushes create Preview Validation Environment URLs.

**CLI ad-hoc deploys** (secondary):

```bash
npm run deploy:preview       # preview validation environment
npm run deploy:prod          # production (verify preview first)
```

Verify a preview before promoting:

```bash
npx vercel curl / --deployment <preview-url>
```

**Local production build:**

```bash
npm run build
npm run start
```

## License

MIT — see [LICENSE](LICENSE).
