# Testing

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright test
```

The database suite applies the actual migrations to embedded PostgreSQL with a minimal Supabase Auth identity stub. It exercises tenant isolation, role restrictions, invite binding, manual payment idempotency and balance protection, QR validation and rate limiting, daily duplicate protection, streaks, owner corrections, achievement uniqueness, reward redemption, subscription and branch limits, platform access, and reminder opt-outs. Requests issued within one embedded connection verify repeat handling. Production concurrency verification still requires a Supabase test from separate connections.

Playwright uses an installed Chrome by default. Set `FITSTREAK_BROWSER=msedge` to use Edge. The browser suite checks responsive widths of 320, 375, 390, 768, 1024, 1440 and 1920 pixels across the landing page and sample dashboard screens. It tests search, role and gym switching, and the reception QR preview.

Real Supabase email flows, hosted storage, mobile camera permissions, merchant webhooks, WhatsApp, and production backup restoration require their respective environments.

Run `npx playwright test --workers=2` after building to check the demo through Vite preview. Set `FITSTREAK_STATIC=1` for the same suite against static `dist` with no demo API. Unset the variable before running the hosted suite again.
