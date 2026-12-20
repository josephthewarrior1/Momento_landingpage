# Momento landing imagery

These six photos are local WebP exports of the invitation studio's own AI-generated fictional examples. The hero images retain their original 1024 px width; the other cards are resized to 800 px width. They are editable example photography, not customer portraits or testimonials. No competitor photography, logos, partner badges, or product screenshots are used.

| Landing asset | Studio source | Template |
| --- | --- | --- |
| momento-royal-cover.webp | public/assets/invitations/generated-royal-cover.png | Royal Blue, royal, Klasik |
| momento-tides-cover.webp | public/assets/invitations/generated-tides-cover.png | Silver Tides, tides, Editorial |
| momento-verdant-cover.webp | public/assets/invitations/generated-verdant-cover.png | Verdant Vow, verdant, Floral |
| momento-letter-cover.webp | public/assets/invitations/generated-letter-cover.png | Sepucuk Janji, letter, Editorial |
| momento-heritage-cover.webp | public/assets/invitations/generated-heritage-cover.png | Heritage Vows, heritage, Klasik |
| momento-javanese-cover.webp | public/assets/invitations/generated-java-couple.png | Sekar Kinasih, javanese, Adat |

Template metadata matches src/features/invitations/themeCatalog.js in the main Momento studio. Preview URLs are /templates/:id. The official Momento logo and loop-shaped M emblem were supplied by the owner. Transparent PNGs are stored in `public/branding/`; provenance and preparation details are documented in `public/branding/BRANDING.md`. The existing local Inclusive Sans and Instrument Serif font files are retained as requested.

Font licenses are bundled in `font-licenses/`. The originals are from the official Google Fonts repository:

- Inclusive Sans: https://raw.githubusercontent.com/google/fonts/main/ofl/inclusivesans/OFL.txt
- Instrument Serif: https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentserif/OFL.txt

## Homepage preview

The 1200 × 630 social card at `try/momento-preview.jpg` shows the actual Villa Fiore, After Hours, Larasati and Velluto covers. It uses the supplied Momento wordmark and fictional sample names.

The illustrations, seal and photographs in `try/editions/` are original assets generated specifically for Momento in December 2026 with OpenAI image generation. The complete prompt register and full-sized images are maintained in DashboardWedding under `docs/MOMENTO_EDITIONS.md` and `public/assets/templates/`.

The ten font families under `fonts/editions/` are local Fontsource Latin builds under the SIL Open Font License. Each family includes the original license alongside the WOFF2 files.
