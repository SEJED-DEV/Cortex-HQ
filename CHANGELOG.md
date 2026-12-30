# Changelog

All notable changes to Cortex HQ are documented here.

## Unreleased

### Fixed
- Corrected the public team integration to use https://dev.cortexhq.net/api/public/roles and render its public roles and assigned member profiles.
- Removed the obsolete configurable team API URL that could point production at the wrong host.
- Removed the duplicate response-security headers from vercel.json so Next.js is the single source for the site's security policy.
- Removed the obsolete interest-cohort Permissions-Policy feature and allowed the configured Cloudflare Web Analytics script and its collection endpoint.
- Canonicalized support.cortexhq.net to https://cortexhq.net/support and disabled client-side prefetching for the footer Support link to avoid the failing RSC prefetch.
- Distinguished an empty public team directory from a failed roles-service request, and added a Discord applications call-to-action for the empty state.
- Added versioned favicon references to encourage browsers to refresh the CortexHQ brand icon.

### Changed
- Updated the Team page's Open Graph and X/Twitter metadata with explicit canonical URLs, descriptive copy, and a versioned 1200 × 630 social preview.
- Replaced generic homepage social preview artwork with the supplied CortexHQ main banner.
- Added the supplied Discord banner at the exact Open Graph image URL used by the Discord landing route.
- Updated generated page-specific social preview cards to use the official CortexHQ logo.
- Added dedicated Open Graph and X/Twitter metadata for privacy and terms pages, and completed status-page social metadata.
- Added the supplied main and error banner PNGs and a compact official logo asset for social previews.

### Added
- Added dedicated Cortex Bot and QuranBot product landing pages with SoftwareApplication and FAQ structured data.
- Added route-specific Open Graph and X/Twitter preview images generated at 1200 × 630 for the homepage, product pages, dashboard, team, support, status, and error pages.
- Added Organization and WebSite structured data, a compact Cortex brand mark, and the supplied homepage and error banners.
- Expanded the XML sitemap to include canonical product and marketing pages, and excluded redirect-only, placeholder, and noindex routes.
- Added a root error boundary with the supplied CortexHQ error banner.
- Preserved previously indexed Cortex Bot and QuranBot URLs with permanent redirects to their canonical product pages.
- Added SEO setup and Search Console submission instructions to the project README.

### Changed
- Strengthened homepage and product copy around the current Cortex Bot and QuranBot feature sets.
- Corrected unsupported support-page claims about product pricing, open-source status, and feature availability.
- Marked the Discord redirect and service-status placeholder as noindex.
- Updated site-wide metadata, crawler directives, social previews, and the favicon.

### Added
- Added a global Cortex-styled custom context menu with navigation and link actions, while preserving native context menus in editable fields.
- Added dedicated SEO metadata for the homepage, dashboard, team, support, status, privacy, terms, Discord landing page, and not-found page.
- Added the Cortex HQ Discord banner to `public/og/discord.png` and configured a large Open Graph/Twitter preview for `/discord`.
- Replaced the `/discord` HTTP redirect with a metadata-capable landing page that forwards visitors to the official invite.

### Changed
- Fixed the dashboard prerender failure caused by calling Framer Motion client components from a Server Component.
- Began the monochrome, Apple-inspired website rebuild.
- Replaced the homepage hero, navigation, footer, bot directory, about section, projects section, dashboard landing page, and not-found page.
- Removed fabricated bot usage metrics, project statistics, and service uptime claims.
- Reworked the team directory to use a configurable HTTPS API integration point.
- Replaced the static status dashboard with a clear placeholder until real monitoring is connected.
- Replaced unverified project cards and repository metrics with a direct organization link.

### Added
- Added `/discord` redirect to the official Cortex HQ Discord server: `https://discord.gg/tzejFdV96j`.
- Added project setup documentation and environment variable reference.
- Added Cortex ModMail as a discontinued bot: its service is shut down, while support remains available for the published single-server legacy version.
- Added a GitHub Actions workflow for TypeScript checks and production builds.

### Removed
- Removed the duplicate `next.config.js`; `next.config.ts` is the single Next.js configuration.
- Removed the static team fallback roster and in-memory team API cache.
- Removed obsolete Discord invite references from the support experience.


### Added
- Replaced the dashboard redirects on /privacy and /terms with CortexHQ organization-level policy pages, distinct from individual product policies.
- Added /rules as a standalone page for the official CortexHQ Discord server rules; it is intentionally not linked from the site footer.
- Added privacy, terms, and Discord rules pages to the XML sitemap.

### Changed
- Updated the footer Privacy and Terms links to use the canonical cortexhq.net routes.

### Changed
- Expanded the Discord rules page with direct links to the CortexHQ Terms of Service and Privacy Policy, plus Discord's Terms of Service, Community Guidelines, and Privacy Policy.
- Clarified that community participation requires following the applicable CortexHQ and Discord rules and policies.
