# Cortex HQ

The public website for the Cortex HQ ecosystem.

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide icons

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

| Variable | Required | Description |
| --- | --- | --- |
| `CORTEX_TEAM_API_URL` | No | HTTPS endpoint returning the public team directory. Leave unset until the official endpoint is provided. |

The team endpoint may return either an array of members or an object containing a `members` array. Each member should contain:

```json
{
  "id": "unique-id",
  "name": "Display name",
  "role": "Public role",
  "avatar": "https://example.com/avatar.png",
  "department": "Development"
}
```

Only `id`, `name`, and `role` are required. The website proxies this source through `/api/team`; no team data is hardcoded or cached in process memory.

## Useful commands

```bash
npm run dev
npm run build
npm run start
npm run check
```

## Important routes

- `/` — homepage and ecosystem overview
- `/discord` — redirect to the official Cortex HQ Discord server
- `/team` — team directory
- `/api/team` — server-side team data integration
- `/status` — service status integration placeholder

## Project notes

- Bot-specific legal pages remain linked to their existing destinations.
- QuranBot privacy and terms pages are hosted on the QuranBot website.
- Cortex ModMail's service has been shut down. Its published single-server legacy version is archived, but support remains available for that release.
- Live status values must come from a real monitoring source; do not add placeholder uptime or service-health claims.
