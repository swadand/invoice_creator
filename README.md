# Lysto Invoice Creator

React/Vite invoice and quotation editor with PDF export, partial payments, and a Lysto letterhead.

## Login

Enter `adminotm` in the password field. The app compares it with a Base64-encoded constant in `src/auth/AuthGate.jsx`. No username or credential setup is required. Refreshing or signing out locks the editor.

Base64 is encoding, not encryption. This is a basic browser-side gate that can be bypassed; it does not enforce secure access control or encrypt locally saved invoices.

## Development and deployment

```sh
npm ci
npm run dev
npm run build
```

Publish the `dist` directory to GitHub Pages. The production base path in `vite.config.js` is `/invoice_creator/`.

Print and Export PDF use the same generated Letter-size PDF without browser webpage headers or footers.

## Checks

```sh
node --test src/utils/totals.test.js
npm run lint
npm run build
```
