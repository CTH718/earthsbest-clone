# Earthsbest Clone — Project Context

## Purpose
This project is a pixel-perfect Next.js clone of https://www.earthsbest.com/, built using the /clone-website skill.

## Stack
- **Next.js 16** — App Router, React 19, TypeScript strict
- **shadcn/ui** — Radix primitives + Tailwind CSS v4
- **Tailwind CSS v4** — oklch design tokens
- **Lucide React** — default icons (to be replaced with extracted SVGs)

## Key Commands
```bash
npm run dev          # Start dev server (port 3000)
npm run build        # Production build
npx tsc --noEmit     # Type check
```

## Clone Status
- [x] Phase 1: Reconnaissance
- [x] Phase 2: Foundation build
- [x] Phase 3: Component extraction and build (13 components)
- [x] Phase 4: Page assembly
- [x] Phase 5: Visual QA (desktop 1440px + mobile 390px)

## How to continue the clone
Open this directory and launch Claude Code with Chrome MCP, then re-run:
```
cd ~/Projects/earthsbest-clone
claude --chrome
/clone-website https://www.earthsbest.com/
```
