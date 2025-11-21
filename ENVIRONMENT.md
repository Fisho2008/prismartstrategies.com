## Environment Variables

Create a `.env.local` file in the project root with the following keys:

```
RESEND_API_KEY=your_resend_api_key
CONTACT_RECIPIENT_EMAIL=owner@example.com
```

- `RESEND_API_KEY`: Generate from [Resend](https://resend.com). Required for sending transactional emails.
- `CONTACT_RECIPIENT_EMAIL`: The inbox that should receive contact submissions. During early testing Resend only allows the email tied to your account.

## Production recommendations

1. **Resend domain verification**
   - After purchasing `prismartstrategies.com`, add it in Resend → Domains.
   - Add the requested SPF/DKIM DNS records via your registrar.
   - Update the API route `from` address to `hello@prismartstrategies.com` once verified.

2. **Vercel deployment**
   - Add the same environment variables in Vercel → Project → Settings → Environment Variables.
   - Create separate entries for `Production` and `Preview` if needed.

Restart the dev server (`npm run dev`) after adding or changing environment values.

