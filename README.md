# DesignSystem

A comprehensive design system website showcasing **15 design styles** with **30 interactive components** per style, built with React 18, TypeScript, Tailwind CSS, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Tech Stack

- **React 18** + **TypeScript** — UI framework
- **Vite** — Build tool
- **Tailwind CSS 3** — Utility-first styling
- **Framer Motion** — Animations
- **Shiki** — Code syntax highlighting
- **React Router 6** — Client-side routing
- **Lucide React** — Icons

## Design Styles

| # | Style | Status |
|---|-------|--------|
| 1 | Glassmorphism | ✅ Complete (30 components) |
| 2 | Minimalism | 🚧 Scaffolded |
| 3 | Neumorphism | 🚧 Scaffolded |
| 4 | Brutalism | ✅ Complete (30 components) |
| 5 | Material Design | 🚧 Scaffolded |
| 6 | Skeuomorphism | 🚧 Scaffolded |
| 7 | Flat Design | 🚧 Scaffolded |
| 8 | Dark Mode / Midnight | 🚧 Scaffolded |
| 9 | Cyberpunk / Neon | ✅ Complete (30 components) |
| 10 | Claymorphism | 🚧 Scaffolded |
| 11 | Aurora / Gradient Mesh | 🚧 Scaffolded |
| 12 | Swiss / International | 🚧 Scaffolded |
| 13 | Retro / Vaporwave | 🚧 Scaffolded |
| 14 | Organic / Biomorphic | 🚧 Scaffolded |
| 15 | Bento Grid | 🚧 Scaffolded |

## Pages

- `/` — Home with animated style previews
- `/styles` — Style gallery with filters
- `/styles/:id` — Individual style with all 30 components
- `/tokens` — Design tokens with export (JSON, CSS, SCSS)
- `/playground` — Mix components from different styles
- `/guidelines` — Usage guidelines and accessibility
- `/compare` — Side-by-side style comparison

## Figma Token Sync

1. Install [Token Studio](https://tokens.studio/) in Figma
2. Go to Sync Providers → Add New → URL/Local
3. Point to `src/tokens/tokens.json`
4. Pull tokens into Figma

## Components (30 per style)

Buttons, Cards, Inputs, Selection, Overlays, Feedback, Navigation, Data Display — each fully interactive with hover/active/disabled states, animations, and accessibility support.

## License

MIT
