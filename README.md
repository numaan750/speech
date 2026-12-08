This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Contact form email

The contact form sends email through Gmail SMTP with Nodemailer. Add only these two values to `.env` in the project root (never commit this file):

```env
SMTP_EMAIL=your-gmail-address@gmail.com
SMTP_APP_PASSWORD=your-16-character-google-app-password
```

The same Gmail address receives the form submissions. Create a Google App Password for that account (2-Step Verification must be enabled); do not use your regular Gmail password. That app password also secures the CAPTCHA challenges. Gmail uses `smtp.gmail.com` on port `465`.

Restart the development server after editing `.env`.

Set the public production URL so canonical and social-sharing metadata resolve
to the correct domain. Vercel deployments use the project production URL as a
fallback when this value is omitted.

```env
NEXT_PUBLIC_SITE_URL=https://your-text-to-speech-domain.com
```

## RankOnPilot blog integration

The blog listing and article pages request published posts from RankOnPilot on the server. Set these four values in `.env` for this website:

```env
RANKONPILOT_API_URL=https://www.rankonpilot.com
RANKONPILOT_BLOG_ENDPOINT=/api/public/blogs
RANKONPILOT_API_KEY=your-rankonpilot-api-key
RANKONPILOT_WEBSITE_URL=https://your-text-to-speech-domain.com
```

Use the exact website URL registered in RankOnPilot for `RANKONPILOT_WEBSITE_URL`; it is sent as the `websiteUrl` query parameter to scope the articles. The API key is sent only in a server-side `x-api-key` header and is never exposed to the browser. Blog responses and per-article results use Next.js remote caching so Vercel instances can reuse them. To make published changes visible on the next visit, configure RankOnPilot to send its signed `article.publish` webhook to `https://your-text-to-speech-domain.com/api/rankonpilot`, and set the existing `RANKONPILOT_WEBHOOK_SECRET` and `RANKONPILOT_WEBHOOK_BEARER_TOKEN` values in `.env`. The webhook also verifies the website URL against `RANKONPILOT_WEBSITE_URL`. Without the webhook, cached blog data refreshes periodically. The provided public blogs endpoint returns the collection, so a cold cache still needs the collection; article pages select and cache only the requested post from it. Restart the server after changing `.env`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
