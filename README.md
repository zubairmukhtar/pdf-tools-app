This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy to EC2

The GitHub Actions workflow at `.github/workflows/deploy.yml` runs lint and build checks for pull requests and pushes to `main`. Successful pushes to `main` are then deployed over SSH to `/var/www/pdf-tools-app` on EC2.

Add these repository secrets: `EC2_HOST`, `EC2_SSH_KEY` (the unencrypted OpenSSH/PEM private key, stored as multiline text), `EC2_KNOWN_HOSTS` (the EC2 host's `known_hosts` entry), and `EC2_USER`. Do not use the `.pub` file, a PuTTY `.ppk`, or a base64-encoded key. Obtain the host key from a trusted source and verify its fingerprint before saving it as `EC2_KNOWN_HOSTS`; the workflow enforces strict host-key checking. The EC2 instance must have Node.js/npm, rsync, and PM2 installed, and the app must already be registered in PM2 as `pdf-tools-app`. Configure `NEXT_PUBLIC_SITE_URL` in the deployment directory's `.env.production`; environment files are preserved during deployment.

## Language support

Use the language selector in the header to change the interface language. The selection is saved in browser storage and restored on the next visit. Language options, translations, and the English fallback are defined in [`app/lib/i18n.ts`](./app/lib/i18n.ts).

When adding or changing interface copy, pass the English source text through `translate` and add its translation to each supported language dictionary. Text without a dictionary entry falls back to English.

## Google Drive and Dropbox

PDF tools can import files from Google Drive and Dropbox. These pickers download selected PDFs directly into the browser; the app does not upload them to its server. Configure the following public app identifiers before building or deploying:

- `NEXT_PUBLIC_GOOGLE_API_KEY`: Create an API key in Google Cloud and enable the Google Picker API and Drive API. Restrict it to your website origin and `https://docs.google.com/*` under website restrictions, and restrict API access to the Picker API and Drive API.
- `NEXT_PUBLIC_GOOGLE_CLIENT_ID`: Create a web OAuth client and add your website origin to its authorized JavaScript origins. The picker requests the `drive.file` scope, which grants access to files the user selects.
- `NEXT_PUBLIC_GOOGLE_APP_ID`: The numeric Google Cloud project number associated with the API key and OAuth client.
- `NEXT_PUBLIC_DROPBOX_APP_KEY`: Create a Dropbox Chooser app and register the domains where the site is hosted.

These `NEXT_PUBLIC_` values are included in the browser bundle and are not secrets. Do not put client secrets in them. Restrict the Google API key and configure the provider origins. Since Next.js embeds public variables at build time, rebuild after changing them.

## Search engine setup

Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin (for example, `https://your-domain.com`) before deploying. It is used for canonical, social, robots, and sitemap URLs; those absolute URLs are omitted until the variable is configured. The root layout provides page metadata and SoftwareApplication/WebSite structured data, while `app/robots.ts`, `app/sitemap.ts`, and `app/opengraph/route.tsx` provide crawler and sharing assets.

Each PDF tool has a shareable route in the form `/{tool-slug}`, such as `/word-to-pdf`. Tool pages include tool-specific metadata, instructions, tips, visible FAQs, and FAQ structured data. These routes are included in the sitemap when `NEXT_PUBLIC_SITE_URL` is configured. The older two-segment tool URLs redirect to the canonical single-segment route.
