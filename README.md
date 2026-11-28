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

The homepage lives in `src/app/page.tsx`.

The site uses self-hosted Cormorant Garamond and Manrope fonts.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Frontend verification

Use Node.js 24. Run `npm test` for the contact and metadata unit tests. Run
`npm run lint`, `npx tsc --noEmit --incremental false`, and `npm run build`.

Start the production build with `npm run start -- --hostname 127.0.0.1 --port 3128`.
In another terminal, run `npm run test:frontend` and `npm run test:browser`.
The browser suite uses a local Chromium-based browser. Set `BROWSER_EXECUTABLE`
if Edge, Chrome, or Chromium is installed outside the default paths.
Both smoke commands accept `TEST_BASE_URL` to override the local server URL.

Set `SITE_URL` to the verified HTTPS origin before building for deployment.
To test a build with a configured origin, set `TEST_SITE_URL` to that same
origin when running the HTTP suite. A build without an origin deliberately
publishes no canonical URLs or sitemap entries.
