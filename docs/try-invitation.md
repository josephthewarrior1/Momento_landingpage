# Wedding preview

The homepage renders Villa Fiore, After Hours, Larasati and Velluto before sign-up. The React artwork and its stylesheet in `src/editions/` are shared with the DashboardWedding guest renderer. Keep them in sync when changing typography, visual composition or envelope layers. The sole price source is the public catalog. Existing campaign URLs for earlier designs remain supported. A new visit starts with Villa Fiore unless this tab already selected a design from this release or the link requests a specific design.

Build with VITE_MOMENTO_APP_URL set to the canonical checkout origin. Release together with the matching DashboardWedding app. The public catalog must confirm live prices before the homepage displays any amount. The preview works without the price service.

Names and the optional date share the short-lived tab format used by the demo and checkout. Editing the trial never adds names to URLs, analytics or WhatsApp text. The home design key contains only an allowlisted template ID.

Run `node --test tests/*.test.mjs` and `npm run build` before release.
