# CLAUDE.md — Project Context

## Project: DesignSystem
A comprehensive design system website with 15 design styles, each with 30 interactive components.

## Architecture
- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Routing**: React Router 6
- **Build**: Vite 5
- **Icons**: Lucide React

## Key Files
- `src/tokens/tokens.json` — Figma-compatible design tokens
- `src/utils/styleData.ts` — Style & component metadata registry
- `src/types/index.ts` — Core TypeScript types
- `src/components/styles/{name}/index.tsx` — Style component modules
- `src/pages/StyleDetail.tsx` — Dynamic route rendering components

## How Styles Work
Each style module exports a `{StyleName}Components` map:
```ts
export const GlassmorphismComponents = {
  'primary-button': { Component: GlassPrimaryButton, name: 'Primary Button' },
  // ... 30 total
};
```

`StyleDetail.tsx` imports these maps and renders them by style ID.

## Adding a New Style
1. Create `src/components/styles/{name}/index.tsx`
2. Export all 30 components following existing patterns
3. Export a `{Name}Components` map
4. Import in `StyleDetail.tsx` and add to `STYLE_COMPONENTS`
5. Set `isComplete: true` in `src/utils/styleData.ts`

## Token System
- Tokens live in `src/tokens/tokens.json`
- Hook: `useTokens(styleId?)` returns global/style tokens
- Exporter: `tokenExporter.ts` outputs JSON, CSS vars, SCSS vars
- Figma sync via Token Studio plugin

## Commands
- `npm run dev` — Start dev server (port 5173)
- `npm run build` — Production build
- `npm run preview` — Preview production build
