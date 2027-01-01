# Future Pricing Integration

Phase 1 intentionally preserves existing INR pricing exclusively for **Nirman Web** (e.g., `/pricing`, `/services/shopify-store-development`, `/custom-build`) and uses `"Request a Quote"` placeholders for **Nirman AI** and **Nirman Creative**.

To attach pricing later:
- Update each service's `pricing` object (`mode: "existing_page"`, `label`, `href`) inside its division config file.
- Add dedicated calculator routes (e.g., `/custom-build?division=ai-automation`) when approved.
- Never hardcode prices inside `DivisionLandingPage.tsx`.
