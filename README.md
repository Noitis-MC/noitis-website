# Noitis™

> **Technology people can trust.**

Noitis is a technology brand being built in Greece with an international horizon. We create focused software for difficult operational problems where clarity, control, and trustworthy decisions matter.

Our aim is simple: make advanced technology feel dependable. We look for places where people and businesses lose time, control, or confidence because important work is fragmented across tools and manual processes, then engineer a clearer system around the real decision.

## Visit Noitis

The public Noitis website is live at:

**https://noitis.gr/**

The website is publicly accessible over HTTPS at the Noitis domain and does not require a GitHub account. It is deployed from `main` through GitHub Pages.

## What we build

Noitis is building a family of focused products. Each product addresses a different problem, but all share the same standard: intelligence should be understandable, controlled, and useful in the real workflow.

### AgentGate

**AI governance** — a governance gateway for AI agents that applies organization policy and routes sensitive actions through human approval when required.

### AutoPaylot

**Financial obligations** — financial-obligation control for organizing recurring commitments and deciding what is ready before money moves.

### Business Resource Scheduler

**Operational scheduling** — constraint-based scheduling for work that depends on people, skills, equipment, spaces, locations, availability, and business rules.

### EarnLogic

**Compensation intelligence** — commercial performance and incentive compensation connected by calculation lineage that explains monetary results.

### FamilyOS

**Family coordination** — a parent-first, child-centred experience for discovery, bookings, schedules, saved items, and everyday family coordination.

### LegacyCI

**Database change intelligence** — dependency, lineage, and pre-change impact analysis for complex database systems with explicit evidence and visible uncertainty.

FamilyOS is publicly accessible through https://family-os.gr/ and Business Resource Scheduler through https://business-rs.gr/. Both homepage and product-page Open links point to their approved public applications. Other products keep their informational landing pages until publicly launched. Public descriptions are intentionally conservative: current capability is kept separate from future work, and products without an approved public deployment are not linked to private, local, or placeholder environments.

## How we build

**Trust first.** Security, transparency, reliability, and user control are part of the product—not finishing touches.

**Useful intelligence.** Advanced technology should remove real work and uncertainty, not create complexity for its own sake.

**Human control.** Automation should expand capability while keeping important decisions understandable and accountable.

**Built for real people.** Readable, predictable interfaces should work for people of different ages and technical experience.

## Our roots

Noitis is inspired by the Greek intellectual tradition around *nous* and *noesis*: mind, thought, understanding, and the conception of an idea.

For us, Noitis is the one who sees what could exist before it exists—and engineers it into reality. That becomes a practical standard: technology should help people understand better, decide with confidence, and act with greater control.

Noitis began with a builder's question: where are people and businesses still accepting friction, uncertainty, or unnecessary manual work simply because a better system has not been built yet?

## Company website

This repository publishes the official Noitis company website. The site presents Noitis, its product family, its principles, and its public legal information. It is intentionally static-first and does not operate a customer account system, payment service, contact-form backend, or customer database. Production may use privacy-first Cloudflare Web Analytics for owner-only aggregate page-view/performance visibility; no public visitor counter is rendered.

## Project structure

```text
noitis-website/
├── *.html                 One entry file per public page (Vite needs these at the root to keep clean URLs)
├── src/
│   ├── entries/           The script each HTML page loads (home, company, product, legal pages)
│   ├── pages/             One React component per page type
│   ├── components/        Shared UI: header and footer, logo mark, language switcher, legal layout
│   ├── content/           All site text in English and Greek, plus the product catalogue
│   ├── i18n/              Language selection and persistence
│   ├── lib/               Small helpers (safe browser storage)
│   ├── assets/brand/      Product logos bundled into the site
│   └── styles/            Design tokens, page layouts and accessibility styles (index.css loads them all)
├── public/                Files served as they are: favicon, touch icon, manifest, robots, sitemap, social image
├── scripts/
│   ├── build/             Generates sitemap and robots, prepares local environment files
│   └── checks/            Content, link, quality and browser checks used by CI
├── docs/
│   ├── architecture/      System overview
│   ├── content/           Product catalogue rules
│   ├── decisions/         Architecture decision records
│   ├── engineering/       Engineering standard, frontend architecture, browser compatibility
│   ├── legal/             Privacy, terms and trademark policy
│   ├── operations/        Production and hosting
│   └── ROADMAP.md         Lifecycle record
├── brand/                 Source brand files that are not shipped (app icon, previous logos)
└── .github/               CI, deployment and ownership rules
```

Where to change things:

| To change | Edit |
|---|---|
| Any text on the site | `src/content/` (English and Greek live side by side) |
| Products, links and logos | `src/content/productCatalog.ts` and `src/assets/brand/products/` |
| Colours and spacing | the tokens at the top of `src/styles/site.css` |
| Page titles and search descriptions | the matching `*.html` file at the root |
| Header, footer and theme | `src/components/SiteChrome.tsx` |

## Contact

For company, product, privacy, legal, or brand enquiries:

**chouliarasmatthaios@gmail.com**

## Legal

- [Privacy](./docs/legal/PRIVACY.md)
- [Terms](./docs/legal/TERMS.md)
- [Trademark](./docs/legal/TRADEMARK.md)
- [License](./LICENSE)

Noitis™ and the Noitis product names, logos, and brand assets are protected under the repository's license and trademark terms. All rights are reserved except where an explicit written permission states otherwise.

## Run with Docker Desktop

Requirements: Docker Desktop only.

```powershell
docker compose up -d --build
```

Open http://localhost:5190.

- This is a production build served by nginx, the same files GitHub Pages publishes; canonical links point at the local address.
- For live editing with instant reload, keep using `npm run dev`.

| Task | Command |
|---|---|
| Rebuild after `git pull` | `docker compose up -d --build` |
| Logs | `docker compose logs -f` |
| Stop | `docker compose down` |
