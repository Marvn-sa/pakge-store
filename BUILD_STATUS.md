# Build Status — v0.1.1

## PASS

- Independent repository created; current Smart theme was not changed.
- Brand tokens and responsive design system created.
- Arabic RTL and English LTR foundations included.
- Readex Pro is fixed across the theme source with Regular, Medium, and Bold weights; no font files are bundled.
- Header uses the store logo and Salla navigation dynamically.
- Footer is rebuilt from scratch and contains no stray `uye` text.
- Homepage custom components are configurable through `twilight.json`.
- Product listing uses Salla filters, sorting data, and products-list component.
- Product page includes real product gallery, options, quantity, add-to-cart, availability, reviews, and related products through dynamic variables/components.
- Cart uses real cart items, quantities, coupons, free-shipping state, and Salla cart summary.
- No hardcoded product IDs, SKUs, stock, GTIN, fake reviews, fake scarcity, or fake sales activity.
- JSON and source-level validation passed locally.
- Static desktop and mobile preview can be rendered without external assets.

## NEEDS FIX / VERIFY IN SALLA

- Install dependencies in a network-enabled development environment.
- Run the Webpack production build.
- Import/connect repository in Salla Partners.
- Run `salla theme preview` against a demo store.
- Verify every custom web component tag against the preview runtime.
- Confirm exact customer-page route/component coverage in the connected store.
- Test all product types, variant combinations, out-of-stock states, quick-buy, gifting, attachments, digital files, and food/service forms if used.
- Test Arabic and English storefronts with actual translated store data.
- Run Lighthouse and browser/device QA.
- Replace all optional prototype/hero placeholders with official store assets before launch.
- Obtain explicit approval before any theme publication.

## Release gate

Do not publish this theme until every item in `docs/QA_CHECKLIST.md` is PASS.
