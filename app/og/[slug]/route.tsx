import { ImageResponse } from "next/og";

export const runtime = "edge";
export const revalidate = 86400;

const pages: Record<string, { eyebrow: string; title: string; description: string }> = {
  discord: { eyebrow: "THE CORTEXHQ COMMUNITY", title: "Join the conversation.", description: "Product support, announcements and community updates from CortexHQ." },
  privacy: { eyebrow: "CORTEXHQ POLICIES", title: "Your privacy matters.", description: "Read how CortexHQ handles information and protects your data." },
  terms: { eyebrow: "CORTEXHQ POLICIES", title: "Terms of service.", description: "The terms that apply when using CortexHQ websites and services." },
  home: { eyebrow: "THE CORTEXHQ ECOSYSTEM", title: "Better tools for thriving communities.", description: "Discord bots, community tools and practical digital services." },
  dashboard: { eyebrow: "CORTEXHQ CONTROL CENTER", title: "Manage your community tools.", description: "A central workspace for connected Cortex products and server settings." },
  team: { eyebrow: "THE PEOPLE BEHIND CORTEXHQ", title: "Meet the team.", description: "The people building and maintaining the CortexHQ ecosystem." },
  support: { eyebrow: "CORTEXHQ SUPPORT", title: "Help for your community.", description: "Product assistance, troubleshooting and community support." },
  status: { eyebrow: "CORTEXHQ INFRASTRUCTURE", title: "Service status.", description: "Status information for CortexHQ services." },
  error: { eyebrow: "CORTEXHQ", title: "Something went wrong.", description: "Return to CortexHQ and continue exploring the ecosystem." },
  "cortex-bot": { eyebrow: "CORTEX BOT", title: "Discord moderation and community management.", description: "Moderation, automod, music, tickets and server tools." },
  quranbot: { eyebrow: "QURANBOT", title: "Quran listening and reminders on Discord.", description: "Quran radio, Azkar reminders, prayer times and role-based controls." },
};

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug] ?? pages.home;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "66px 76px", color: "#fff", background: "radial-gradient(circle at 78% 18%, rgba(255,255,255,.13), transparent 34%), linear-gradient(135deg, #151515 0%, #050505 58%, #101010 100%)", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <img src="https://cortexhq.net/assets/cortexhq-og-logo.png" width="58" height="58" style={{ objectFit: "contain", borderRadius: 14 }} />
        <div style={{ fontSize: 25, fontWeight: 700, letterSpacing: 4 }}>CORTEXHQ</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 990 }}>
        <div style={{ color: "rgba(255,255,255,.55)", fontSize: 17, letterSpacing: 5, marginBottom: 24 }}>{page.eyebrow}</div>
        <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2.5, marginBottom: 22 }}>{page.title}</div>
        <div style={{ color: "rgba(255,255,255,.62)", fontSize: 25, lineHeight: 1.4, maxWidth: 850 }}>{page.description}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,.18)", paddingTop: 22, color: "rgba(255,255,255,.48)", fontSize: 16, letterSpacing: 2 }}>
        <span>BUILD · CONNECT · INNOVATE</span><span>cortexhq.net</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
