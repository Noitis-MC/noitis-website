# Frontend Architecture

## Current state

The Noitis website remains intentionally small. Code under `src/` is grouped by role:

- `entries/` — one small file per HTML entry (`home`, `company`, `product`, `privacy`, `terms`, `trademark`) that mounts the right page inside `LanguageProvider` and loads `styles/index.css`;
- `pages/` — `HomePage.tsx` (homepage composition), `CompanyPage.tsx` (products directory, how-we-build, about and contact), `ProductLandingPage.tsx` (the six product pages) and `PrivacyPage.tsx`, `TermsPage.tsx`, `TrademarkPage.tsx`;
- `components/` — `SiteChrome.tsx` (the one shared header, footer, theme hook and page layout), `BrandMark.tsx`, `LanguageSwitcher.tsx` and `LegalPageLayout.tsx`;
- `content/` — every piece of public copy in English and Greek: `chromeCopy.ts` (navigation, footer, status labels), `siteContent.ts` and `siteContentGreek.ts` (homepage), `companyPageContent.ts`, `productLandingContent.ts`, `legalContent.tsx`, plus `productCatalog.ts` (product names, landing paths, logos and approved public app URLs);
- `i18n/LanguageContext.tsx` — language selection and persistence;
- `lib/storage.ts` — safe access to saved preferences (never throws when storage is blocked);
- `assets/brand/products/` — product marks bundled by Vite;
- `styles/index.css` imports `styles/site.css` (design tokens, base, header/footer, shared components), `styles/pages.css` (page layouts) and `styles/quality.css` (reduced motion, forced colours, print).

Brand colours (navy, blue, violet, coral on white and light grey) are defined once as tokens at the top of `styles/site.css`, with a navy dark theme. The Noitis eye is drawn inline by `NoitisMark` in `components/BrandMark.tsx` so it follows the theme; product marks are SVG files in `src/assets/brand/products/` with `-light` and `-dark` variants. The home page keeps content short by revealing products, principles and company story in place (filters, tabs and a details panel) with short fades that respect reduced-motion settings. Each HTML entry applies the saved theme in a tiny inline script before first paint.

Do not split every section into components merely to mirror larger Noitis applications.

## Product catalogue boundary

`content/productCatalog.ts` owns names, landing paths, logos, and approved public app URLs. A product is shown as live exactly when it has a `publicUrl`; localized categories and descriptions live in the content files. It does **not** become authoritative for product business behavior; product repositories remain the implementation authority.

Public URLs arrive through `VITE_*` variables. Development links are generated into ignored `.env.development.local`, so local convenience is isolated from production-mode configuration.

## State rules

Local browser state is appropriate for theme preference and mobile-menu state. Do not use browser state as the source of truth for protected product data, identity, billing, permissions, or operational state.

## Legal-page ownership

Legal content must remain explicit and reviewable. React legal pages and root Markdown legal files should communicate the same current operator/hosting/data-practice facts. Update both when material behavior changes.

## Publication metadata

Canonical/social metadata lives in the HTML entry points and is parameterized by the publication base URL in `vite.config.ts`. Sitemap/robots generation belongs to `scripts/build/generate-publication-files.mjs`, not React runtime code.

## Accessibility rules

Interactive controls must remain keyboard-operable and visibly focusable. Mobile navigation requires clear control semantics. Theme/logo variants should not duplicate meaningful alternative text. Browser/accessibility validation remains part of the release gate.

## Growth path

If the website later adds a CMS, forms, analytics, localization, authenticated areas, or a richer catalogue, evolve the architecture around that real capability. Do not pre-build service/data/backend layers for requirements that do not exist.
