# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**veyameraweb** is an Astro-based marketing website for Veyamera Advisory, an independent technology, AI, and strategic advisory firm. The site showcases services, publishes consulting insights, and provides contact information for investors and business leaders.

## Essential Commands

| Task | Command |
|------|---------|
| Start dev server | `npm run dev` |
| Build for production | `npm run build` |
| Preview production build locally | `npm run preview` |

The dev server runs on `http://localhost:3000` by default.

## Architecture

### Core Structure

The project uses **Astro 7** with minimal dependencies (only sitemap integration). The architecture follows Astro's file-based routing pattern:

- **Pages** (`src/pages/`): File-based routing. Each `.astro` file becomes a route. Dynamic routes use `[...slug].astro` for catch-all patterns.
- **Components** (`src/components/`): Reusable Astro components (Header, Footer, Geometry).
- **Layouts** (`src/layouts/Base.astro`): Master layout wrapper handling SEO, metadata, and global structure.
- **Styles** (`src/styles/global.css`): Global CSS applied via the base layout.
- **Content** (`src/content/`): Markdown-based content collections configured via schema.

### Content Collections

The **insights** collection stores published consulting articles:

- **Path**: `src/content/insights/*.md`
- **Schema** (defined in `src/content.config.ts`):
  - `title` (string): Article headline
  - `description` (string): Meta description and preview text
  - `date` (date): Publication date
  - `category` (enum): One of `Technology`, `AI`, `Investment`, or `Enterprise Value`
  - `draft` (boolean): Defaults to `false`. Set to `true` to hide from public feeds.

Insights are accessed via dynamic routes at `/insights/[slug]` and listed at `/insights/`.

### SEO & Meta

The Base layout handles:
- Canonical URLs to prevent duplicate content issues
- Schema.org structured data (`ProfessionalService`)
- OpenGraph and Twitter card metadata
- Font preloading (Cormorant Garamond for headings, Inter for body)

Theme color is `#103D42`.

## Development Notes

- **Site domain**: Configured in `astro.config.mjs` as `https://www.veyamera.com`.
- **Sitemap**: Auto-generated via `@astrojs/sitemap` integration.
- **Markdown frontmatter**: All insight posts require the schema fields above. The `draft` flag is the publish control.
- **Framework**: ES modules only (`"type": "module"` in package.json). Use modern JavaScript syntax.

## Page Routes

| Route | File | Purpose |
|-------|------|---------|
| `/` | `src/pages/index.astro` | Home page |
| `/about` | `src/pages/about.astro` | About the firm |
| `/services` | `src/pages/services.astro` | Service offerings |
| `/who-we-serve` | `src/pages/who-we-serve.astro` | Target audience/sectors |
| `/contact` | `src/pages/contact.astro` | Contact form/information |
| `/insights` | `src/pages/insights/index.astro` | Insights feed |
| `/insights/[slug]` | `src/pages/insights/[...slug].astro` | Individual insight article |
| `/privacy` | `src/pages/privacy.astro` | Privacy policy |

## Deployment to Production (IONOS)

### Setup (One-time)

1. Copy `.env.example` to `.env` and add IONOS SFTP credentials:
   ```bash
   cp .env.example .env
   ```
   
2. Find your IONOS credentials in Control Panel → Hosting → Your hosting → SFTP

### Release & Deploy Workflow

**Use this for all production deployments:**

```bash
npm run release
```

This interactive command will:
1. Verify no uncommitted changes exist
2. Show current version and suggest next version (patch/minor/major)
3. Create a git tag with your release description
4. Push tag to GitHub
5. Build and deploy to IONOS via SFTP

**Example flow:**
```
Current version: v1.0.2
Select version bump: [1] Patch: v1.0.3
Release description: Header layout improvements and mobile fixes
→ Creates tag v1.0.3
→ Pushes to GitHub
→ Builds and deploys to IONOS
```

### Manual Deployment (without tagging)

If you need to deploy without creating a tag:

```bash
npm run deploy
```

### Versioning Strategy

- **Patch** (`v1.0.3`): Bug fixes, small improvements
- **Minor** (`v1.1.0`): New features, non-breaking changes
- **Major** (`v2.0.0`): Breaking changes, major redesigns

Each git tag corresponds to exactly one production deployment.
