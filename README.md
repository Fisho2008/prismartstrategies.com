## PrismART Strategies Website

Next.js 16 + Tailwind CSS experience for PrismART Strategies, a transatlantic art consulting practice.

### Tech stack
- Next.js App Router with TypeScript
- Tailwind CSS (design tokens defined in `globals.css`)
- Framer Motion for hero animations
- Resend API for contact form delivery

### Local development
```bash
npm install
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000) to preview. Update `src/content/site.ts` to change copy/CTA data.

### Environment variables
See `ENVIRONMENT.md`. At minimum:
```
RESEND_API_KEY=your_resend_api_key
CONTACT_RECIPIENT_EMAIL=owner@example.com
```
Restart `npm run dev` when these change.

### Deployment checklist
1. Initialize a Git repository and push to GitHub.
2. Import the repo into [Vercel](https://vercel.com) and configure environment variables.
3. Once the custom domain (`prismartstrategies.com`) is purchased, connect it in Vercel.
4. Verify the same domain inside Resend so the contact form can email any recipient using a branded `hello@prismartstrategies.com` sender.

### Future CMS integration
Content is centralized in `src/content/site.ts`. For Sanity or another CMS, mirror that schema. See `docs/CMS_PLAN.md` for a step‑by‑step outline.

### Useful scripts
| Command | Description |
| --- | --- |
| `npm run dev` | Start local dev server |
| `npm run build` | Production build |
| `npm run start` | Run compiled app |
| `npm run lint` | ESLint check |
