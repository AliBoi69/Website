# Next.js + Stripe (Easy) — Minimal scaffold

This repo is a minimal Next.js (Pages router) example that uses **Stripe Checkout**.
It's set up for **easy deployment from an iPhone**:

Quick overview:
- `GET /` — product listing with a Buy button
- `POST /api/create-checkout-session` — server-side creates Stripe Checkout Session (uses STRIPE_SECRET_KEY)
- `POST /api/webhook` — webhook handler (verifies signature using STRIPE_WEBHOOK_SECRET)
- `success` and `cancel` pages shown after checkout.

## Files to edit
- `pages/index.js` — change products array to your products
- `.env.local` — create from `.env.example` and fill your Stripe test keys

## Test card
Use card number `4242 4242 4242 4242` with any future expiry and CVC `123` in Stripe test mode.

## iPhone-friendly deployment steps (easy)
1. Create a GitHub account (or sign in) at https://github.com on your iPhone.
2. In GitHub, create a new repository (e.g., `nextjs-stripe-easy`) and upload this project's files using "Add file" → "Upload files" in the web UI. Upload the entire zip contents.
3. Create a free Vercel account at https://vercel.com and connect it to your GitHub account (Vercel has an easy GitHub import flow).
4. In Vercel, import the repo you created. Vercel will detect Next.js automatically.
5. In Vercel project settings, add Environment Variables:
   - `STRIPE_SECRET_KEY` (use Stripe test secret key)
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (use Stripe test publishable key)
   - `STRIPE_WEBHOOK_SECRET` (you'll get this after configuring a webhook in Stripe)
   - `CURRENCY` (e.g., USD)
   - `NEXT_PUBLIC_DOMAIN` (set to your Vercel URL e.g., https://your-project.vercel.app)
6. Deploy. Once deployed, open your site and click Buy → you'll be redirected to Stripe Checkout in test mode.
7. To configure webhooks (so your site gets payment events):
   - In the Stripe Dashboard → Developers → Webhooks → Add endpoint.
   - Use the URL: `https://<your-vercel-domain>/api/webhook`
   - Add event: `checkout.session.completed` (and others if you want)
   - After creating, Stripe will give you a webhook secret — paste that into Vercel env var `STRIPE_WEBHOOK_SECRET`.
8. Swap test keys for live keys when ready (and verify Stripe identity/payout setup).

## Notes & Security
- Do NOT commit real secret keys to git. Use environment variables.
- Stripe Checkout reduces PCI scope because payment details are collected on Stripe's site.
- This scaffold is intentionally minimal. For production you should add:
  - A database for orders (e.g., Supabase, Firebase, MongoDB Atlas)
  - Email receipts
  - Order fulfillment logic

## Need help?
Reply with "Deploy for me" if you'd like step-by-step help while you do the GitHub + Vercel steps on your iPhone — I'll guide you through each tap.
