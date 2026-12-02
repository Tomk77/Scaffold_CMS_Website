# Scaffold website

Standalone Next.js website for Scaffold CMS. It ports the supplied product design and reads published
pages, navigation, and redirects from the CMS GraphQL delivery API.

## Requirements

- Node.js 22 or newer
- pnpm 9.1.4
- Scaffold CMS running on `http://localhost:4000`
- A site-scoped publishable token from **Site settings → API access**

## Local setup

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Fill `CMS_PUBLISHABLE_TOKEN` in `.env.local`. The website starts at
[http://localhost:4001](http://localhost:4001); the CMS remains on port 4000.

The token is server-only. Do not rename it to a `NEXT_PUBLIC_*` variable.

## CMS delivery strategy

- The homepage renders the root page's ordered published block list. Hero, metrics, steps, feature
  rows, live-page section, FAQ, CTA, links, screenshots, and example data are all authored in the CMS.
- Presentation components and icon-token mappings remain in this repository; authorable copy and
  content values come from GraphQL.
- `app/[...slug]/page.tsx` resolves any published page by its URL, so templates do not require separate
  GraphQL queries.
- Known published URLs are collected during `next build` with `generateStaticParams`.
- Local development fetches fresh CMS data on every request. Production keeps new and changed routes
  available at runtime and revalidates CMS fetches every 60 seconds by default.
- Published navigation and redirects are consumed from the same GraphQL contract.
- When the CMS is unavailable, the marketing homepage shows an operational connection state instead
  of invented fallback marketing content. CMS-owned routes use the application error boundary.

Configure the refresh interval with `CMS_REVALIDATE_SECONDS`.

## Visual editing in the CMS

Inside the Scaffold CMS page editor the homepage runs as a preview. `ScaffoldPreviewRoot` shows the
server-rendered published page until the editor sends its current blocks over the
`@scaffold-cms/preview` bridge, then renders those blocks with the same marketing components. The
live renderer is lazy-loaded, so visitors never download it, and unsaved content only ever exists in
the editor's browser. `preview-blocks.ts` shapes editor blocks like the published GraphQL contract;
keep it in step with the CMS resolvers.

Marketing blocks annotate what an editor can change on the page: `scaffoldBlockProps` for blocks,
the `Text` component for plain text, list items, and `|` columns, `scaffoldLinkFieldProps` for
links, and `scaffoldImageFieldProps` for images. Every visible homepage field is annotated. Lists are
keyed by index so an item keeps focus while it is edited. The annotations are inert data attributes for visitors. Images
with an absolute URL, such as CMS uploads, bypass the Next.js image optimizer.

`NEXT_PUBLIC_SCAFFOLD_CMS_ORIGIN` must be the exact origin of the CMS that embeds the site.
The website and CMS install the same packed bridge from `vendor/scaffold-cms-preview-0.1.0.tgz`,
built from preview-package commit `aa7d5b5`. Update both copies and lockfiles together when changing
the preview protocol.

## Quality commands

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm check
```

`pnpm check` runs the full local CI sequence. GitHub Actions runs the same checks on pushes and pull
requests.

## Repository handoff

This directory is an independent Git repository. The local `.env.local` and publishable token are
ignored by Git.
