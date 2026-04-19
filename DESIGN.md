# Design Brief: 360Airo Obsidian Glass Command Center

## Tone
Ultra-premium dark tech platform. Obsidian Glass aesthetic — minimalist precision-focused SaaS cockpit for professional sales teams. High-density information architecture with electric vibrancy on critical actions.

## Palette
| Token | Light OKLCH | Dark OKLCH | Purpose |
|-------|---|---|---------|
| Background | 0.97 0.01 250 | 0.09 0 0 | Page base — true black in dark |
| Card | 0.98 0 0 | 0.12 0.01 270 | Elevated surfaces, 1px white/8% borders |
| Primary | 0.65 0.15 250 | 0.65 0.15 250 | Electric Indigo CTAs, active states |
| Accent | 0.6 0.18 150 | 0.6 0.18 150 | Success Emerald — growth metrics, positive sentiment |
| Muted | 0.89 0.01 250 | 0.16 0.01 270 | Secondary text, disabled states |
| Destructive | 0.58 0.21 25 | 0.65 0.19 25 | Danger, destructive actions |
| Chart 1–5 | Indigo, Emerald, Cyan, Purple, Violet | Indigo, Emerald, Cyan, Purple, Violet | Analytics visualization |

## Typography
| Tier | Font | Use |
|------|------|-----|
| Display & Body | Plus Jakarta Sans (400–700) | All UI text, labels, headings — clean precision |
| Mono | JetBrains Mono (400–600) | Timestamps, IDs, metrics, data values — technical precision |

## Structural Zones
| Zone | Style | Purpose |
|------|-------|---------|
| Header | `bg-card` + `border-b border-white/8` | Logo, profile, context |
| Sidebar | `bg-sidebar` + categorized sections | Workflow / Leads / Infrastructure navigation + ⌘K command |
| Metric Strip | `flex gap-2` metric cards with sparklines | Sent, Open Rate, Reply Rate, CTR, Deliverability |
| Content Grid | `bg-background` default | Dashboard main area |
| Cards | `glass-card` (bg-card/95 + white/8 border) | Metric boxes, campaign items, panels |
| AI Panel | Large `glass-card` right column | Strategy suggestions, ghost states when empty |
| Heatmap | Grid of `heatmap-cell` boxes | Time x Day optimal send times |
| Campaign Table | Zebra rows + left border accent | High-density lead/campaign list |
| Status Indicators | `.pulse-live` animated dots | Active campaign status |

## Spacing & Rhythm
8px base grid. Gaps: 8px (xs), 12px (sm), 16px (md), 24px (lg). Card padding: 16px compact. Metric strip: 2px gap between sparkline cards for tight density.

## Component Patterns
- **Metric Card**: Label + large value (mono) + % trend (accent colored) + micro 7-day sparkline
- **Campaign Row**: Left accent border (primary or chart color) + status badge + name + engagement numbers + action menu
- **Sentiment Badge**: `.sentiment-{positive|negative|curious}` — colored pill with text
- **Live Indicator**: `.pulse-live` animated dot on active items
- **Node Connector**: `.node-connector` glowing lines in campaign builder (electric indigo glow)
- **Skeleton Loader**: `.skeleton-loader` pulsing muted bg for async data

## Motion & Effects
- `.transition-smooth`: 0.3s ease on all interactive elements (hover, active, focus)
- `.glass-border`: 1px white/8% border, subtle glassmorphic framing
- `.glass-card`: semi-transparent card surface (95% opacity) with backdrop blur for depth
- `.pulse-live`: 2s pulsing animation for live indicators
- `.node-connector`: drop-shadow glow effect on flow lines

## Signature Detail
Glassmorphic card borders with 1px white/8% translucency create premium ethereal feel. Colored left borders on campaign rows guide visual hierarchy. Emerald accent sparks growth data. Minimal radius (4px, 2px, 0) maintains technical precision.

## Constraints
- Dark mode primary (Obsidian Glass theme). Light mode as accessibility fallback.
- No heavy shadows. Depth through glassmorphism, translucent borders, layering.
- Minimal radius: 4px (cards), 2px (buttons), 0 (metrics). Clean geometric edges.
- Grid alignment: 8px vertical/horizontal. High-density compact spacing.
- Electric Indigo sparingly for CTAs. Emerald for growth. Restraint on color application.
