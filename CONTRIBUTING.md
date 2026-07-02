# Contributing to anchor-ref-site

Thank you for contributing to Anchor validation. This repository is both a public landing page and a living demonstration of Anchor practices.

## Before you contribute

1. Read [anchor/project.md](anchor/project.md) for the project charter
2. Read [anchor/context.md](anchor/context.md) for vision and goals
3. Review [anchor/validation.md](anchor/validation.md) for current validation status
4. Check [anchor/glossary.md](anchor/glossary.md) for terminology

## Ways to contribute

### Validation observations

Record evidence from adopting Anchor in your project. See [anchor/evidence/README.md](anchor/evidence/README.md) for format and process.

### Documentation improvements

Update `anchor/` for project knowledge and `docs/` for site documentation. The landing page consumes repository content — keep authoritative copy in the repository, not in React components.

### Landing page changes

- Surface curated excerpts from `anchor/` and `docs/` via the content layer in `src/lib/content/`
- Do not duplicate long-form documentation in component files
- Link to repository paths for full detail

### Architectural decisions

Significant decisions require an ADR in `anchor/decisions/`. See the ADR index for examples.

## AI-assisted development

Read [AGENTS.md](AGENTS.md) before starting work. Contributors should:

- Treat the repository as the primary source of shared project understanding
- Record significant decisions in ADRs rather than relying on conversation history
- Update project knowledge when implementation changes
- Leave the project in a better state for the next contributor

## Development setup

```bash
npm install
cp .env.example .env.local   # optional: override external URLs
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pull request guidelines

- Keep changes focused and traceable
- Update relevant `anchor/` or `docs/` files when changing behavior or content
- Ensure `npm run build` passes
- Describe what observation or problem your change addresses

## Code of conduct

Be respectful, evidence-driven, and constructive. This project explores whether Anchor helps collaboration — contribute observations, not hype.
