# Freeze Manufacturers website

Single-page site for <https://www.freeze.net.in>, built with React, TypeScript,
Vite and Tailwind CSS, and hosted on Vercel.

## Layout

The app lives in `web/`, which is the root directory of the Vercel project.

```
web/
├── api/contact.ts     Vercel Function that emails contact form inquiries
├── public/            Static files: logo, certificates, robots.txt, sitemap.xml
├── src/
│   ├── components/    One file per page section
│   ├── data/          Contact details and product catalogue
│   ├── App.tsx
│   └── main.tsx
└── index.html         Page title, SEO tags and structured data
```

## Common edits

| To change                | Edit                                                       |
| ------------------------ | ---------------------------------------------------------- |
| Phone numbers, WhatsApp  | `web/src/data/company.ts`, and `web/index.html` (SEO data) |
| Products                 | `web/src/data/products.ts` (also updates the form's list)  |
| Product counts in text   | `Hero.tsx` and `FAQ.tsx` in `web/src/components/`          |
| Where inquiries are sent | `INBOX` in `web/api/contact.ts`                            |

## Development

Run these from `web/`:

```sh
npm install
npm run dev        # front end only; /api/contact is not served
npx vercel dev     # front end and /api/contact
npm run typecheck
npm run lint
npm run build      # type check, then production build
```

The contact form needs the `RESEND_API_KEY` environment variable, set in the
Vercel project (and in `web/.env.local` for local use).

The form has a hidden spam trap and a basic per-server rate limit. For a strict
limit, add a rate limit rule in the Vercel Firewall.
