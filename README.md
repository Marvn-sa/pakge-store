# Pakge Theme — v0.1.1

Private Salla Twilight theme foundation for **Pakge Store | بكج ستور**.

This repository is intentionally independent from the current Smart theme. It does not modify, publish, or replace the live storefront.

## Current status

- Brand design system: implemented.
- RTL/LTR foundation: implemented.
- Custom header and footer: implemented.
- Homepage custom components: implemented.
- Product listing, product page, and cart templates: implemented as a first integration pass.
- Static visual prototype: included under `prototype/`.
- Live Salla preview and runtime QA: pending a connected Salla Partners/GitHub environment.

Read `BUILD_STATUS.md` before treating this as production-ready.

## Requirements

- Node.js `^22.18.0` or `>=24.11.0`
- npm or pnpm
- Salla CLI
- Salla Partners account
- Salla demo store
- GitHub repository linked to Salla Partners

## Install

```bash
npm install
npm run validate
npm run development
```

Production build:

```bash
npm run build
```

## Salla setup

1. Create a **private theme** in Salla Partners.
2. Create a GitHub repository for the theme.
3. Replace the placeholder repository URL in:
   - `package.json`
   - `twilight.json`
4. Push this project to that repository.
5. Connect the repository to the private theme.
6. Run Salla CLI preview against a demo store.
7. Configure the homepage components using original Pakge Store assets only.
8. Complete the QA checklist before publishing.

## Data rules

The theme uses dynamic Salla variables and web components for products, variants, pricing, stock, reviews, navigation, cart, payment methods, social links, and contact data. It contains no hardcoded product IDs, SKUs, inventory values, GTINs, or fabricated reviews.

## Brand

- `#0D0F12`
- `#1C1F23`
- `#E8E8EB`
- `#F8F9F7`
- `#A3FF12`
- Typography: Readex Pro is fixed in the theme identity and loaded from Pakge Store's existing Salla-hosted custom-font library.

No font files are bundled in this repository.

## Visual prototype

Open:

```text
prototype/index.html
```

The prototype uses neutral placeholders instead of invented product imagery. Runtime theme templates use each product's real Salla image dynamically.
