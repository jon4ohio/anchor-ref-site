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

## Deployment

1. Import the project in the [Vercel dashboard](https://vercel.com/new)
2. Set environment variables from [`.env.example`](.env.example)
3. Deploy and verify the preview URL before promoting to production

```bash
npm run build
npm run start
```

## License

MIT — see [LICENSE](LICENSE).
