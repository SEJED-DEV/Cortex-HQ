# CortexHQ

The official public website for the **CortexHQ ecosystem**.

CortexHQ brings together tools for Discord communities, including **Cortex Bot** for moderation and community management, **QuranBot** for Quran listening and reminders, and supporting resources for the community.

- **Website:** https://cortexhq.net
- **Discord community:** https://discord.gg/tzejFdV96j
- **Organization:** https://github.com/SEJED-DEV

## About this repository

This repository contains the source code for the public CortexHQ website. It is the website and product-information layer of the ecosystem; it should not be treated as the source repository for the Discord bots themselves.

The site includes the CortexHQ landing page, product information, public team directory, community/support destinations, and search-engine/social-sharing metadata.

## Features

- **Ecosystem overview** — introduces CortexHQ and its products.
- **Product pages** — public information for Cortex Bot and QuranBot.
- **Public team directory** — retrieves published roles and member profiles from the official public roles API.
- **Community links** — directs visitors to the official Discord community and support resources.
- **SEO and sharing metadata** — route metadata, canonical URLs, Open Graph and X/Twitter cards, structured data, robots.txt, and sitemap.xml.
- **Security-focused defaults** — response security headers, restrictive image host configuration, and server-side handling of the public team API.

## Technology

| Area | Technology |
| --- | --- |
| Framework | Next.js 15 |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide React |
| Date utilities | date-fns |

## Requirements

- Node.js **20.9 or newer**
- npm **10 or newer**

Check your installed versions:

```bash
node --version
npm --version
```

## Getting started

Clone the repository and install its dependencies:

```bash
git clone https://github.com/SEJED-DEV/Cortex-HQ.git
cd Cortex-HQ
npm install
```

Create your local environment file:

```bash
cp .env.example .env.local
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server with Turbopack. |
| `npm run build` | Create a production build. |
| `npm run start` | Start the production server (run after building). |
| `npm run check` | Run the TypeScript type check. |
| `npm run clean` | Remove the generated Next.js build directory. |
| `npm run rebuild` | Clean the generated build directory and create a fresh production build. |

Before submitting a change, run:

```bash
npm run check
npm run build
```

## Public team directory integration

The team directory is backed by the official public roles endpoint:

`https://dev.cortexhq.net/api/public/roles`

The website accesses this service through its server-side `/api/team` route. The response is validated before being exposed to the client, and profile avatar URLs are restricted to HTTPS.

The endpoint is configured in the application code; **no API URL environment variable or local in-memory team dataset is required**. The included `.env.example` is intentionally minimal.

## Main public routes

| Route | Purpose |
| --- | --- |
| `/` | CortexHQ homepage and ecosystem overview |
| `/products/cortex-bot` | Cortex Bot product page |
| `/products/quranbot` | QuranBot product page |
| `/team` | Public team directory |
| `/api/team` | Server-side proxy for public team data |
| `/discord` | Official Discord community redirect |
| `/support` | Support and community information |
| `/status` | Service-status integration placeholder |

Some legal pages are maintained by their respective products and may link to external destinations. QuranBot's privacy and terms pages, for example, are hosted on the QuranBot website.

## Project notes

- The legacy product paths `/bots/cortex-bot` and `/bots/quranbot` permanently redirect to their canonical `/products/...` pages.
- Cortex ModMail is a legacy product. Its service has been shut down; the published legacy release remains available for support, but it should not be presented as an active service.
- The `/status` route is a placeholder integration. Do not interpret it as live service monitoring or publish uptime/health claims unless they are backed by a real monitoring source.
- Search Console and Bing Webmaster Tools verification values must be supplied by the domain owner; verification tokens are not hardcoded in this repository.

## Contributing

Contributions, fixes, and suggestions are welcome.

1. Check the existing implementation before changing a feature.
2. Keep public product information and links accurate.
3. Avoid adding secrets, private API credentials, or personal data to the repository.
4. Run `npm run check` and `npm run build` before opening a pull request.
5. Include a clear description of the change and any relevant screenshots for UI updates.

For questions or community support, visit the [official CortexHQ Discord](https://discord.gg/tzejFdV96j).

---

**CortexHQ** — tools and resources for online communities.

Website: https://cortexhq.net
