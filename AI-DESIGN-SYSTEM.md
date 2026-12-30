# CortexHQ UI Design System — Guide for AI Agents

> Reusable visual and interaction guidance derived from the CortexHQ website. This document describes a design language, not a requirement to copy CortexHQ branding, content, or product structure.

## 1. Purpose

Use this guide when designing, rebuilding, or restyling a website and the request is to apply the CortexHQ-style visual system.

The goal is to carry over the **design principles**—dark premium surfaces, restrained glass effects, precise spacing, clear hierarchy, soft gradients, and calm motion—while preserving the destination website's own identity, content, information architecture, and functionality.

Do not turn every website into a CortexHQ clone. A school, SaaS dashboard, portfolio, shop, documentation site, and community website need different layouts even when they share the same visual language.

## 2. Design principles

1. **Dark, quiet foundation.** Use a near-black base rather than pure black everywhere. Let content and a few deliberate highlights create contrast.
2. **Hierarchy before decoration.** Typography, spacing, grouping, and alignment should communicate importance. Glow and blur are supporting details, never substitutes for structure.
3. **Glass as a surface treatment.** Use translucent panels selectively for navigation, cards, overlays, and grouped controls. Keep body text on sufficiently opaque surfaces.
4. **Monochrome by default.** Use white, soft grey, and muted grey for the core palette. Add a brand accent only when the destination website needs one; use it consistently and sparingly.
5. **Soft depth, not heavy shadows.** Prefer thin borders, subtle surface changes, restrained radial light, and small elevation shifts.
6. **Motion should feel intentional.** Use short, smooth transitions for interaction and slower ambient motion only for decorative background elements.
7. **Responsive by design.** The composition must remain deliberate on small screens, not merely shrink desktop content.

## 3. Core visual tokens

These are the reference values from the current CortexHQ stylesheet. Treat them as starting points, not immutable requirements. Adapt contrast and accent values to the destination brand and accessibility needs.

### Colors

| Token | Reference value | Use |
| --- | --- | --- |
| Background | #050505 | Main page background |
| Foreground | #FFFFFF | Primary text and high-emphasis controls |
| Muted text | #858585 | Supporting copy and secondary labels |
| Border | rgba(255,255,255,0.09) | Default panel and divider border |
| Border hover | rgba(255,255,255,0.18) | Interactive border emphasis |
| Glass surface | rgba(255,255,255,0.035) | Quiet translucent surface |
| Glass hover | rgba(255,255,255,0.07) | Hovered glass surface |
| Soft highlight | rgba(255,255,255,0.18) | Restrained glow |

CortexHQ currently uses a nearly monochrome interpretation of its earlier aurora palette. Do not automatically reintroduce saturated purple or blue. If another site has an established brand color, preserve it as a controlled accent rather than replacing its identity.

### Typography

- Primary family: Inter or a comparable modern sans-serif.
- Use a clear scale: large, compact display heading; readable section headings; comfortable body copy; small muted metadata.
- Use medium/semibold weights for headings and primary actions. Avoid making every label bold.
- Keep paragraph line length comfortable. Use balanced wrapping for large headings where supported.
- Use a monospace family such as JetBrains Mono only for code, technical metadata, IDs, or small utility labels—not general body copy.

### Shape and spacing

- Cards: approximately 20–24px corner radius; CortexHQ reference is 22px.
- Buttons: pill-shaped for primary and secondary calls to action.
- Borders: thin and low contrast by default.
- Use a consistent spacing scale (for example 4, 8, 12, 16, 24, 32, 48, 64, 96px).
- Give sections generous vertical separation. Avoid filling every available area with cards.
- Keep content within a readable maximum width and align section edges consistently.

## 4. Surface recipes

### Glass panel

Use a translucent white tint, a thin border, and a moderate backdrop blur. Keep the effect subtle; the content behind it should not make text difficult to read.

Reference:
- Background: rgba(255,255,255,0.045)
- Border: 1px solid rgba(255,255,255,0.10)
- Backdrop blur: approximately 18–22px

### Glass card

Use a very subtle diagonal surface gradient, thin border, and rounded corners. On hover, slightly brighten the surface and border. A tiny upward shift (around 2px) is enough.

### Primary button

Use a high-contrast light pill with dark text. Keep its label concise. On hover, brighten or slightly lift it; on active, apply a very small scale-down.

### Secondary button

Use a translucent dark/glass surface, light text, and a quiet border. Hover should increase surface and border contrast without changing the button's visual identity.

### Highlight / glow

Use radial or soft shadow highlights sparingly around a hero visual, key action, or selected focal point. Avoid glowing every card, icon, heading, and border at once.

## 5. Layout patterns

Choose patterns according to the destination site's purpose. These are compositional guidelines, not mandatory page templates.

### Navigation

- Keep the primary navigation compact and easy to scan.
- Use a restrained dark/glass surface if a floating or sticky header suits the site.
- Make the current location and primary action obvious.
- On mobile, provide a clear, keyboard-accessible menu with a visible close path.
- Do not hide essential navigation behind decorative interactions.

### Hero section

- State what the website or product does in plain language.
- Use one dominant heading, a short supporting paragraph, and one primary action. Add a secondary action only when it has a real purpose.
- A subtle glow, gradient, or product visual may support the hero, but must not compete with the message.
- Avoid oversized empty hero sections that push useful content too far down.

### Content sections

- Give each section one clear purpose and heading.
- Use a consistent content width and alignment system.
- Alternate text, visuals, and grouped content where it improves comprehension.
- Use cards for genuinely separate items—not as a wrapper for every paragraph.

### Feature grids and directories

- Use consistent card padding, title placement, icon sizing, and metadata hierarchy.
- Keep card heights and alignment consistent where a grid benefits from it.
- Make the entire card clickable only when that behavior is expected and accessible.
- On mobile, collapse columns naturally and preserve readable spacing.

### Footer

- Group links by purpose, keep legal and contact destinations discoverable, and maintain enough contrast.
- Do not overload the footer with repeated navigation or decorative content.

## 6. Motion and interaction

Use motion to clarify state and add polish, not to keep the screen constantly moving.

Recommended starting points:
- Hover/focus transitions: 150–250ms.
- Small entrance transitions: 350–700ms.
- Ambient background drift: slow (roughly 25–30 seconds) and low opacity.
- Small hover lift: 1–2px.
- Button active scale: approximately 0.98.

Good motion:
- Fade and slight upward movement as content enters.
- Gentle surface/border brightening on hover.
- Small scale or position feedback on buttons.
- Slow, low-contrast background drift behind content.

Avoid:
- Large parallax effects that interfere with reading.
- Continuous motion on every element.
- Long entrance delays that make content feel unavailable.
- Animating layout dimensions when opacity/transform will work.
- Motion that causes layout shifts or hurts mobile performance.

**Accessibility requirement:** respect prefers-reduced-motion. Remove or greatly reduce non-essential animation when the user requests reduced motion. All interactive elements must have visible keyboard focus states.

## 7. Responsive behavior

Design and verify at these practical widths:
- Small phone: 320–375px
- Typical phone: 390–430px
- Tablet: 768px
- Laptop: 1024–1440px
- Wide desktop: 1600px and above

Rules:
- No horizontal page overflow.
- Headings must wrap without clipping.
- Cards should reduce columns before their content becomes cramped.
- Buttons and navigation targets must remain comfortable to tap.
- Mobile navigation must be usable with keyboard and touch.
- Decorative blur/glow layers must not cover controls or create expensive rendering on low-powered devices.
- Avoid fixed heights for content sections unless the design genuinely requires them.

## 8. Implementation guidance

CortexHQ's current implementation uses Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons. The design language can be implemented in other stacks; do not force these dependencies onto a project that uses a different framework.

When working in an existing repository:

1. Inspect the framework, routes, components, CSS, design tokens, and current responsive behavior first.
2. Identify the site's existing brand assets, typography, content model, and primary user journeys.
3. Map the visual principles in this guide onto the existing architecture.
4. Prefer existing components and dependencies over adding new libraries.
5. Define reusable tokens and component variants instead of scattering one-off values.
6. Keep semantic HTML, accessible labels, keyboard behavior, and real functionality intact.
7. Use the project's existing animation library if one is already present. Do not add Framer Motion solely because CortexHQ uses it.
8. Keep decorative effects lightweight. Prefer CSS for simple transitions and ambient effects.
9. Verify build/type checks and inspect key pages at mobile and desktop widths.
10. Report what changed, what was verified, and any remaining limitations.

### Suggested token layer

Create equivalent variables in the destination project's existing styling system. Example CSS:

~~~css
:root {
  --ui-bg: #050505;
  --ui-fg: #ffffff;
  --ui-muted: #858585;
  --ui-border: rgba(255, 255, 255, 0.09);
  --ui-border-hover: rgba(255, 255, 255, 0.18);
  --ui-glass: rgba(255, 255, 255, 0.045);
  --ui-glass-hover: rgba(255, 255, 255, 0.075);
  --ui-radius-card: 22px;
  --ui-radius-pill: 999px;
  --ui-ease: cubic-bezier(0.16, 1, 0.3, 1);
}
~~~

This is a reference layer only. Merge it with the destination project's existing tokens rather than overwriting unrelated variables.

## 9. Rules for AI agents

When a user asks to apply this system to another website, follow these rules:

- **Inspect before editing.** Read the current app structure and relevant styles before proposing or changing components.
- **Preserve identity.** Keep the target website's name, logo, copy, brand colors (unless asked to change them), and product semantics.
- **Preserve functionality.** Do not remove routes, forms, authentication, analytics, API calls, validation, or interactive behavior while restyling.
- **Adapt the layout.** Reuse the visual language, not CortexHQ's exact page structure. Build the layout that best serves the target site's content.
- **Avoid unnecessary dependencies.** Use what the project already has.
- **Avoid visual noise.** Do not add glow, blur, gradients, animation, or cards simply because they appear in this guide.
- **Do not invent content.** Use the site's actual content and data. If content is missing, ask or use clearly marked placeholders.
- **Be responsive and accessible.** Check mobile layouts, contrast, focus states, semantic structure, and reduced motion.
- **Make scoped changes.** Do not refactor unrelated code or modify files outside the requested scope.
- **Verify.** Run the relevant checks and inspect the result before claiming completion.
- **Explain trade-offs.** If a requested effect harms readability, performance, or accessibility, choose a safer implementation and explain briefly.

## 10. Reusable prompt for another AI agent

Copy this prompt into the target website's coding agent, alongside this guide:

> Read the attached AI-DESIGN-SYSTEM.md and use it as the visual reference for this website. First inspect the repository, existing routes, components, styles, assets, and functionality. Apply the guide's design principles—dark premium surfaces where appropriate, restrained glass panels, thin borders, clear typography, generous spacing, subtle gradients, polished micro-interactions, and responsive layouts—without copying CortexHQ's branding or forcing its exact page layout. Preserve this website's identity, content, routes, and behavior. Reuse the existing framework and dependencies. Make only scoped changes needed for the requested design work. Respect accessibility, keyboard navigation, and reduced-motion preferences. Run the project's relevant checks and report exactly what changed and what you verified.

## 11. Quality checklist

Before calling the work complete, confirm:

- [ ] The target website still looks and reads like its own brand.
- [ ] The visual system feels consistent across pages.
- [ ] Typography and spacing establish a clear hierarchy.
- [ ] Glass, glow, gradients, and shadows are restrained.
- [ ] Cards and buttons share consistent shape and interaction behavior.
- [ ] Mobile layouts work without horizontal overflow.
- [ ] Keyboard focus is visible and controls remain accessible.
- [ ] Reduced-motion preferences are respected.
- [ ] Existing routes and functionality still work.
- [ ] Build/type checks pass, or failures are clearly reported.

---

**Reference implementation:** app/globals.css, tailwind.config.ts, and app/layout.tsx in this repository.
