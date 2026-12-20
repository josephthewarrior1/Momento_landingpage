# Wedding preview

The homepage renders an editable sample before sign-up. Its local WebP assets come from the corresponding Momento designs in DashboardWedding. The garden and lace envelope belong to Puspa Jawa, both portrait cutouts to Dear Us, and the peacock doors to Serambi Biru. The last illustration was generated specifically for Momento in December 2026. Heritage Vows uses the existing Momento cover photograph.

Build with VITE_MOMENTO_APP_URL set to the canonical checkout origin. Release together with the matching DashboardWedding app. The public catalog must confirm live prices before the homepage displays any amount. The preview works without the price service.

Names and the optional date share the short-lived tab format used by the demo and checkout. Editing the trial never adds names to URLs, analytics or WhatsApp text. The home design key contains only an allowlisted template ID.

Run `node --test tests/*.test.mjs` and `npm run build` before release.
