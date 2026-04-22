# adderall-website

Source for **[iqqi.app](https://iqqi.app)** — the marketing + skill catalogue for the
**Adderall AI** meta-skill pack. Each dosage (5 mg → 30 mg) is a SKILL.md that tells an
AI agent how strictly to follow another skill, from `0.10` exploration up to `1.00`
literal execution.

Works with:

- **Adderall Claude** — Claude Code, Claude Desktop, claude.ai
- **Adderall Cursor** — Cursor agent skills
- **Adderall Codex** — OpenAI Codex CLI (`AGENTS.md` + `~/.codex/skills`)
- **Adderall Hermes** — Hermes skills hub

One-shot install for every supported agent:

```bash
npx adderall install all
```

## Project structure

```
.
├── frontend/               # Astro + Tailwind site
│   ├── astro.config.mjs    # site: https://iqqi.app, sitemap integration
│   ├── public/             # logo.svg, banner.png, robots.txt, humans.txt
│   ├── skills/             # SKILL.md per dosage (source of truth)
│   │   ├── adderall-5mg/
│   │   ├── adderall-7.5mg/
│   │   ├── adderall-10mg/
│   │   ├── adderall-12.5mg/
│   │   ├── adderall-15mg/
│   │   ├── adderall-20mg/
│   │   ├── adderall-30mg/
│   │   └── install/install.md
│   └── src/
│       ├── components/     # SiteHeader, Bottle, ProductCard
│       ├── layouts/Layout.astro
│       ├── lib/skills.ts   # loads every SKILL.md via import.meta.glob
│       ├── pages/
│       │   ├── index.astro       # aisle + 7 product cards
│       │   ├── [slug].astro      # /adderall-<mg>/ — one page per dosage
│       │   └── 404.astro         # "Out of Stock" page
│       ├── scripts/dispensary.ts # search, cart meter, copy-to-clipboard
│       └── styles/global.css
├── package.json            # pnpm workspace root
└── pnpm-workspace.yaml
```

## Commands

From the repo root (uses pnpm workspaces, runs inside `frontend/`):

| Command         | Action                                      |
| :-------------- | :------------------------------------------ |
| `pnpm install`  | Install dependencies                        |
| `pnpm dev`      | Start dev server at `http://localhost:4321` |
| `pnpm build`    | Build static site to `frontend/dist/`       |
| `pnpm preview`  | Preview the production build                |
| `pnpm astro …`  | Run any Astro CLI command                   |

## SEO

- Per-page `<title>` / `<meta description>` / `<meta keywords>` with the full target set
  (`adderall ai`, `adderall claude`, `adderall cursor`, `adderall codex`,
  `adderall hermes`, `adderall openclaw`, `iqqi app`, `iqqi agent`, …).
- Canonical URLs, `<link rel="sitemap">`, Open Graph + Twitter Card
  (image: `/banner.png`, 1247×531).
- JSON-LD: `Organization`, `WebSite`, `SoftwareApplication`, `ItemList`, `FAQPage`
  (home), plus `Product`, `SoftwareSourceCode`, `BreadcrumbList`, `TechArticle`
  (each dosage).
- `/robots.txt` is AI-crawler friendly (GPTBot, ClaudeBot, Claude-Web, PerplexityBot,
  Google-Extended, CCBot) and points to `/sitemap-index.xml`.
- `/404.html` is `noindex, nofollow` and excluded from the sitemap.

## Deployment

The `frontend/dist/` directory is a pure static bundle — drop it into any static host
(Vercel, Netlify, Cloudflare Pages, S3, GitHub Pages). The site expects to live at
`https://iqqi.app`. If you move hosts, update `site:` in `frontend/astro.config.mjs`
and rebuild.

## License

MIT.
