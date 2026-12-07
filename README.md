# Zeshan Saleem portfolio

Next.js 16 (App Router) site for https://www.zeshansaleem.com.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` / `npm run typecheck` | ESLint and TypeScript checks |
| `npm run images:work` | Rebuild case-study crops from `source-assets/captures` |

## Where things live

- `lib/content.ts`: profile, services, case studies, roles, credentials and archive. Only add verified facts.
- `lib/blog-posts.ts`: articles; each links to a service.
- `lib/site.ts`: production origin (defaults to `https://www.zeshansaleem.com`), used by canonicals, Open Graph, sitemap and robots.
- `lib/seo.ts`: `pageMetadata()` gives every page its own title, description, canonical and social tags.
- `app/actions/contact.ts` and `lib/inquiry-delivery.ts`: inquiry form validation, spam checks and email delivery.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Required for the inquiry form to send email in production (Resend; sender on a verified domain). Without them a deployed form shows an error with the email address, never a false confirmation. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional GA4. Records `generate_lead`, `email_click` and `contact_cta_click` with no personal data. |
| `REDIRECT_VERCEL_ALIAS=1` | Optional. 301s `zeshan-saleem.vercel.app` to the main domain once ownership is confirmed. |
| `NEXT_PUBLIC_SITE_URL` | Only if the primary domain changes. |
| `CONTACT_OUTBOX=1`, `CONTACT_FORCE_FAILURE=1` | Local testing only: write inquiries to `.outbox/`, or simulate a failed send. Never set on a live deployment. |
