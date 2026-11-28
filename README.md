This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Set `CATALOG_SOURCE=static` in `.env.local` (see `.env.example`), then run the development server:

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

## Local PostgreSQL catalog

Use Node.js 24 and PostgreSQL 16. Create a dedicated local database named
`kanchan_dev` and a local login role that owns it. For example, from an
administrative `psql` session on the development server:

```sql
CREATE ROLE kanchan_dev_owner LOGIN;
\password kanchan_dev_owner
CREATE DATABASE kanchan_dev OWNER kanchan_dev_owner;
```

Copy `.env.example` to `.env.local` and replace the placeholder in
`DATABASE_ADMIN_URL` with the connection URL for that local owner.
Keep actual URLs out of Git. Use a dedicated catalog owner for migrations
and seeds, separate from the runtime reader.

```text
npm run db:migrate
npm run db:seed
npm run test:db
```

Migrations are ordered SQL files under `db/migrations`. The runner checks
applied files against a checksum, serializes setup in PostgreSQL, and
rolls back a failed migration transaction. Add a new migration for a
schema change. The seed inserts missing records by stable ID, preserving
any edits and publication decisions on records already present. Prices are
stored as exact integer NPR minor units. Three therapy catalog entries
reference the package they share a price with.

For integration tests, create a separate disposable local database named
`kanchan_catalog_test`, set `TEST_DATABASE_URL` to its owner connection
URL, and run `npm run test:db:integration`. The suite migrates, seeds, and
updates that test catalog. Use an empty database reserved for the suite.

### Catalog source and runtime permissions

- `CATALOG_SOURCE=static` uses the bundled catalog and prerenders list pages.
  Detail routes render on demand in both modes. Static mode requires no database URL.
- `CATALOG_SOURCE=database` uses published PostgreSQL views for catalog routes
  and the sitemap. Set the same mode when running `next build` and `next start`.
  The build requires no running database. Serve the resulting build with a
  server-only `DATABASE_URL`. A missing URL or failed read yields a server error.
  Unpublished and unknown detail slugs return HTTP 404.
- Set the confirmed `SITE_URL` before building and at runtime to publish
  absolute sitemap, canonical, and sharing URLs. Without it the sitemap is empty.

Create a dedicated runtime login through the database administrator. Give it
no ownership, elevated role memberships, or schema creation permissions.
After migration, apply the published-view grants as the catalog owner:

```text
psql -h <host> -U <catalog-owner> -d <database> -v catalog_reader=<runtime-role> -f db/grant-catalog-reader.sql
```

Use a password prompt or your database provider's secure authentication.
Use verified TLS for a remote database. Put only the reader's URL in the
application environment. Supply `DATABASE_ADMIN_URL` only to the controlled
migration/seed process. Migrations run as separate commands before deployment.

### Staging and publication

Build in database mode with a staging origin and run `npm run start` against
your migrated and seeded staging database. Run the frontend HTTP and browser
suites against that server, with `TEST_SITE_URL` matching the build. The live
database test (`npm run test:db:http`) requires a database-mode production build
with a fixture origin, an empty disposable loopback test database that has been
migrated and seeded, and a dedicated passwordless fixture login named
`catalog_web_test` with the published-view grants. The suite temporarily changes
fixture records and starts local servers on ports 3130 through 3133.

Database-backed catalog pages and sitemap read on every request. Detail
metadata and content share a lookup within the request. Future admin writes
will be visible after their transaction commits, without a rebuild or cache
invalidation call. Avoid placing a shared HTML cache in front of these routes
until an explicit invalidation policy exists.

Enable managed backups or point-in-time recovery before publishing real data.
Take a backup before a schema rollout and rehearse restoration into a separate
staging database. Run migration, publication, and frontend checks against the
restored copy before routing traffic to it.
