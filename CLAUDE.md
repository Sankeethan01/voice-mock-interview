# CLAUDE.md — Voice Mock Interview

## Project Overview

A voice-based mock interview application

## Tech Stack

| Layer      | Technology                                                   |
| ---------- | ------------------------------------------------------------ |
| Framework  | Next.js 16.1.6 (App Router, RSC)                             |
| Language   | TypeScript 5 (strict mode)                                   |
| UI Library | shadcn/ui (radix-nova style, Base UI + Radix)                |
| Styling    | Tailwind CSS v4 (via `@tailwindcss/postcss`)                 |
| Icons      | Hugeicons (`@hugeicons/react`, `@hugeicons/core-free-icons`) |
| Fonts      | Noto Sans (primary), Geist Sans, Geist Mono                  |
| Utilities  | `clsx` + `tailwind-merge` (via `cn()` in `lib/utils.ts`)     |
  Voice Agent | ElevenLabs 

## Project Structure

```
app/                  # Next.js App Router pages & layouts
  layout.tsx          # Root layout (fonts, metadata)
  page.tsx            # Home page
  globals.css         # Tailwind + CSS variables (light/dark themes)
components/
  ui/                 # shadcn/ui components (button, card, input, select, etc.)
  component-example.tsx
  example.tsx
lib/
  utils.ts            # cn() utility
public/               # Static assets (SVGs, favicon)
```

## Key Conventions

- **Import alias**: `@/*` maps to the project root (configured in `tsconfig.json`).
- **Component aliases** (from `components.json`):
  - `@/components` — all components
  - `@/components/ui` — shadcn UI primitives
  - `@/lib` — utilities and helpers
  - `@/hooks` — custom hooks
- **shadcn/ui**: Style is `radix-nova`, base color `zinc`, icon library `hugeicons`. Add new components with `npx shadcn@latest add <component>`.
- **CSS variables**: Theme tokens defined in `globals.css` using `oklch()`. Supports light and dark mode (`.dark` class).
- **Server Components**: RSC is enabled by default (`"rsc": true` in `components.json`). Use `"use client"` directive only when needed.

## Commands

```bash
npm run dev       # Start dev server
npm run build     # Production build
npm run start     # Start production server
npm run lint      # Run ESLint
```

## Style Guidelines

- Use `cn()` from `@/lib/utils` for conditional class merging.
- Prefer Tailwind utility classes; theme colors via CSS variables (`bg-background`, `text-foreground`, etc.).
- Follow shadcn/ui patterns for new UI components.
- Use `@hugeicons/react` for icons.
