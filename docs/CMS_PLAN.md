# PrismART Strategies – CMS & Deployment Plan

## 1. Content Architecture

The site now reads content from `src/content/site.ts`. When moving to a CMS (Sanity recommended), mirror the following collections:

| Module | Fields | Notes |
| --- | --- | --- |
| `hero` (singleton) | eyebrow, title, description, `capabilities[]`, `stats[]` | Populate hero section + capability highlights |
| `servicePillars` | title, description, icon (enum: strategy/curation/brokerage) | Drives the three pillars grid |
| `projectHighlights` | title, summary, location, year | Used on the Projects & Collaborations section |
| `testimonials` | quote, author, role (optional) | Powers testimonial CTA |

### Implementation steps
1. `npm install sanity @sanity/client next-sanity`
2. `npx sanity init --dataset production --template clean`
3. Create schemas reflecting the modules above.
4. Expose a read-only token and store in `.env.local` (e.g., `NEXT_PUBLIC_SANITY_PROJECT_ID`, `SANITY_DATASET`, `SANITY_API_VERSION`, `SANITY_READ_TOKEN`).
5. Replace the static imports in `src/content/site.ts` with fetch utilities in `lib/sanity.ts`, then load data in `page.tsx` via `async` server components or `getStaticProps`.

## 2. Deployment Workflow

1. **Version Control**: Initialize a Git repo inside `prismartstrategies.com` and push to GitHub.
2. **Vercel**:
   - Import the repository into Vercel.
   - Configure environment variables (Resend keys, future Sanity credentials).
   - Vercel provides preview URLs for every branch; `main` becomes production.
3. **Custom Domain**:
   - Once `prismartstrategies.com` is purchased, add it in Vercel → Domains.
   - Update the registrar DNS to point to Vercel’s nameservers or add the provided CNAME/A records.

## 3. Email & Contact Form

1. Keep the Resend keys in `.env.local`. For production, add the same keys in Vercel → Project → Settings → Environment Variables.
2. **Domain verification for Resend** (required to email any address):
   - In Resend, go to Domains → Add Domain → enter `prismartstrategies.com`.
   - Add the SPF/DKIM DNS records in your domain host.
   - Update the `from` address in `src/app/api/contact/route.ts` to `hello@prismartstrategies.com` once verified.

## 4. Future Enhancements

- Add case-studies and news collections to the CMS.
- Integrate Calendly/Notion for scheduling.
- Automate newsletter signup via Buttondown or Mailchimp.

This plan keeps editing simple now (JSON) but makes it straightforward to plug in Sanity and deploy professionally on Vercel later.***

