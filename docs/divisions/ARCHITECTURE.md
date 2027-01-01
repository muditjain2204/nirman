# Divisions Architecture (Phase 1)

Nirman Studio's main landing page (`/`) and global color grade remain unchanged as the parent brand home. Three specialized divisions live on dedicated themed landing pages:

- **01 · NIRMAN WEB** (`/divisions/web-development`) — Preserves the existing Nirman Studio color grading (`#130c08` obsidian, `#f7f5f0` ivory, `#f24e1e` / `#ff633e` orange, `#32AFFF` hover).
- **02 · NIRMAN AI** (`/divisions/ai-automation`) — Dedicated **green theme** (`#06130d` dark emerald, `#f2fbf6` mint-ivory, `#10b981` / `#34d399` green).
- **03 · NIRMAN CREATIVE** (`/divisions/creative-marketing`) — Dedicated **pink theme** (`#160811` dark rose, `#fdf3f8` blush-ivory, `#ec4899` / `#f472b6` pink).

## Folder Structure
- `src/types/division.ts` — Shared TypeScript interfaces (`Division`, `DivisionTheme`, `DivisionService`, `DivisionServiceCategory`).
- `src/config/divisions/` — Independent config files (`web-development.ts`, `ai-automation.ts`, `creative-marketing.ts`, `index.ts`).
- `src/components/divisions/` — Shared UI (`DivisionLandingPage`, `DivisionVisuals`, `DivisionFAQ`, `DivisionIcon`).
- `src/app/divisions/` — `/divisions` overview, 3 static landing pages, and dynamic `/divisions/[divisionSlug]/[serviceSlug]` preview fallback.
