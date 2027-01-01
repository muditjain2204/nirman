# Adding a Service

1. Open the relevant division config under `src/config/divisions/`:
   - `web-development.ts`
   - `ai-automation.ts`
   - `creative-marketing.ts`
2. Add an entry to the `services` array matching `DivisionService` in `src/types/division.ts`.
3. Set `status` to `"draft"`, `"preview"`, or `"published"`.
4. If a real route already exists (for example `/services/shopify-store-development`), set `existingUrl` to avoid duplicate pages.
5. Otherwise `/divisions/<divisionSlug>/<serviceSlug>` automatically serves a `noIndex` preview page with an enquiry CTA.
6. The Divisions mega menu, division landing page, and mobile drawer update automatically from the config.
