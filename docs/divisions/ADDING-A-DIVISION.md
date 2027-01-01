# Adding a Division

1. Create `src/config/divisions/<new-division>.ts` exporting a `Division` object with its own `theme`, `categories`, `services`, `useCases`, `process`, `faqs`, and `seo`.
2. Register it in `DIVISIONS` inside `src/config/divisions/index.ts`.
3. Create `src/app/divisions/<new-division>/page.tsx` rendering `<DivisionLandingPage division={NEW_DIVISION} />`.
4. The `/divisions` overview, Navbar mega menu, Footer links, and `sitemap.xml` update automatically from `ACTIVE_DIVISIONS`.
