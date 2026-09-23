# F1 DB - Next

[![Vercel Deployed](https://deploy-badge.vercel.app/vercel/f1-db-lime?style=for-the-badge)](https://f1-db-lime.vercel.app)

Next.js application, based on [Open F1 API](https://openf1.org).
This is a practice project, aimed at mastering Next.js, SSR, performance, caching best-practices.

Contains the following pages:

- Events
  Table of F1 meetings for the current season
- Page for each event
  Contains leas of sessions, with results for each one.
  Also for qualifying - qualifying gaps graph, for races - race positions graph
- Drivers
  Table listing the drivers lineup for the latest session_key
- Teams
  Table listing constructors lineup for the latest meeting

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

Then open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
