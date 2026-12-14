# Arabian Steel Products Factory

A React 18 + Vite website for Arabian Steel Products Factory, built with React Router, CSS Modules, and Lucide React.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build locally
npm run lint
npm test
```

The canonical production origin is `https://www.arabiansteelco.com`. The production build emits an absolute-URL `sitemap.xml` and a matching sitemap reference in `robots.txt`; if `VITE_SITE_URL` is set, it must match that canonical origin.

## Structure

```text
src/
  components/
    common/     Page banners, breadcrumbs, product search results
    home/       Homepage hero
    layout/     Header, responsive navigation, footer, layout
    products/   Product navigation
  data/         Company and product content, image sources
  hooks/        Document title and scroll reveal
  pages/        One page per route, with page-level CSS Modules
  styles/       Global tokens and shared styles
```

Company and product information is maintained in `src/data/company.js` and `src/data/products.js`. Project profiles, client names/logos, and current vacancies are maintained from approved company information. The industrial photographs are local, representative imagery and are labelled as illustrative where shown.

The contact form posts to the Vercel serverless endpoint in `api/contact.js`, which sends validated enquiries to `sales@arabiansteelco.com` through Resend. Before deploying, configure `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` as Vercel environment variables and verify the sender domain in Resend. The API key must remain server-side and must never be prefixed with `VITE_`. The endpoint has server-side validation, a honeypot and a delivery timeout; configure Vercel Firewall rate limiting before making the public form widely available. `vercel.json` configures SPA route fallback and baseline security headers for Vercel deployment.
