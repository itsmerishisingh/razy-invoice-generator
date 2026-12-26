# RAZY Invoice Generator

Create a clean invoice in your browser — items, quantities, rates, discount and tax/GST — with live totals in Indian formatting, then print it or save it as a PDF. Nothing is uploaded; your details never leave the browser.

Built by **Rishi Singh (RAZY)**, a full-stack developer and product/brand designer based in Ranchi, India.

## Features

- Add and remove line items, with per-line totals
- Discount applied before tax, the standard invoicing order
- Live subtotal, discount, tax and grand total (₹, en-IN grouping)
- Validation before printing (sender, client, at least one item)
- Sample invoice, clear/reset, and a print-friendly layout
- Responsive on phone and desktop; no sign-up, no tracking

## Run locally

No build step and no dependencies. Serve the folder with any static server:

```bash
npm start
# or: python3 -m http.server 8000
```

Then open the printed local address in your browser.

## Tests

The invoice maths lives in `src/invoice.js` as pure functions, covered by Node's built-in test runner:

```bash
npm test
```

## Tech

Plain HTML, CSS and JavaScript (ES modules). The design follows the RAZY portfolio language: warm paper background, deep ink text, vermilion accent and serif display headings.

## Licence

MIT — see [LICENSE](LICENSE).
