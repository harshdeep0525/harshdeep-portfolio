# Harshdeep Singh Channa — Connected Growth System

A cinematic, conversion-focused portfolio built with Next.js 16, React 19, React Three Fiber, Three.js, Drei, GSAP ScrollTrigger and Lenis.

## Local development

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Quality checks and production

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Environment configuration

Copy `.env.example` to `.env.local`. Public variables are safe to expose; Supabase service keys, Turnstile secrets and Resend keys must remain server-only.

### Supabase lead storage

1. Create a Supabase project.
2. Open the SQL editor and run `supabase/schema.sql`.
3. Copy the project URL to `SUPABASE_URL`.
4. Copy the service-role key—not the anon key—to `SUPABASE_SERVICE_ROLE_KEY`.
5. Generate a random `LEAD_HASH_SALT`.
6. Never expose the service-role key through a `NEXT_PUBLIC_` variable.

The table has Row Level Security enabled and no browser policies. Only the server route can write leads. A unique submission hash prevents duplicate briefs, while hashed-IP database checks provide a shared rate limit across server instances.

### Resend email delivery

1. Add and verify a sending domain in Resend.
2. Add the required DNS records and wait for verification.
3. Create an API key and set `RESEND_API_KEY`.
4. Set `RESEND_FROM_EMAIL` to an address on the verified domain, such as `Harshdeep Singh <projects@yourdomain.com>`.
5. Set `LEAD_NOTIFICATION_EMAIL` to the enquiry recipient.

The notification uses the lead’s email as Reply-To. The lead is stored before either email is attempted. Notification failures update the database record to `failed` without losing the enquiry.

### Cloudflare Turnstile

1. Create a Turnstile widget for the production domain and localhost testing domain.
2. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` to the public site key.
3. Set `TURNSTILE_SECRET_KEY` to the private secret.

When the secret is configured, server verification is mandatory. Omitting both variables disables Turnstile for local UI development; honeypot, timing, rate-limit and duplicate protections remain active.

### Analytics and contact links

- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: optional GA4 measurement ID.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: digits only, including country code.
- `NEXT_PUBLIC_CALENDAR_URL`: optional scheduling URL; the CTA stays hidden when absent.
- `NEXT_PUBLIC_SITE_URL`: canonical production origin.

Tracked events include hero and service CTAs, work views, project opens, external project opens, WhatsApp, strategy calls, form start, step completion, abandonment, success and failure. UTM and referral context are stored with the enquiry.

## Content updates

Portfolio, creator, service, experience, credibility, education and contact data live in `app/content/site.ts`. Add future projects to the `projects` array and provide a unique slug, accurate relationship type, status and category. Results only render when both `result` and `metricsVerified: true` are present.

Project thumbnails live in `public/assets/`. Sindhi Panchayat currently uses an explicitly labelled in-development placeholder; replace its image and scope once approved media exists.

## Replacing procedural scenes with GLB models

The timeline contract lives in `app/lib/scenes.ts`. Scene geometry lives in `app/components/experience/GrowthCanvas.tsx`. Replace the contents of a scene system or `GrowthCore` with Drei `useGLTF` output while preserving the outer animated group. Export production models with Draco or Meshopt compression, preload them with `useGLTF.preload`, and keep mobile quality tiers lightweight.

## Deployment

Deploy to Vercel or another Next.js-compatible Node host. Add all production environment variables in project settings and use `npm run build`. The enquiry route requires a server runtime and cannot be deployed as a fully static export.

After deployment, submit a real test brief and confirm:

1. A row is present in Supabase.
2. Notification and confirmation emails arrive.
3. `email_status` is `sent`.
4. Reply-To targets the submitted email.
5. Duplicate submissions do not create extra rows.
