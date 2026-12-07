# Membership expiry, renewals and demo access

## Membership Renewals

Owners, managers and authorized receptionists can inspect membership validity and financial balances separately, filter the expiry list, process renewals, and export the recorded timeline. The current gym timezone is used throughout. Transformation Fitness & Gym defaults to Asia/Kolkata.

A renewal uses the selected plan’s stored duration in days. The expiry is inclusive. Early renewals default to the day after the last booked term. Expired memberships default to today and staff can choose a later date. Discount, payment and renewal are committed together. A repeated request ID returns the original renewal, while a repeated noncash transaction reference cannot create another payment. Existing terms are preserved. Printable renewal receipts show payment and balance at renewal.

Managers use the established operational permission level for renewal, reception and payments. Owner profit reports and settings remain owner-only. A manager account is created through the owner’s staff invitation flow.

The existing hourly reminder Worker uses the updated database function. Defaults are seven, three and one day before expiry, expiry day and three days after expiry. The owner configures offsets and the manual WhatsApp template in gym settings. The database honors renewal-reminder opt-outs, deduplicates each membership and offset, cancels obsolete reminders, and tracks read state per viewer. Manual WhatsApp opens a draft with the configured template. The operator reviews and sends it in WhatsApp. Automatic WhatsApp delivery and provider delivery receipts require a separately authorized integration.

Expired membership check-in is blocked by default. The owner can change the policy. Staff can use the manual check-in form to authorize an exception with a reason. The exception is recorded with the visit. The shared attendance transaction retains the daily uniqueness rule and respects suspensions, freezes and closures.

## Demo environment

Open `/demo` or use Explore Demo from the sign-in page. Gym Owner, Gym Manager, Receptionist, Trainer, Member and Super Admin launch without credentials. Both backends use the same migrations, fictional seed, and role permissions. Payments, QR check-ins, and WhatsApp reminders use demo records. The reminder simulation writes an in-app message. It does not contact any delivery service.

Vite development and built Vite preview include the hosted service locally. The optional hosted backend issues a same-origin demo cookie and keeps a separate in-memory database per visitor. Switching roles or gyms rotates the cookie. Hosted sessions expire after 20 minutes idle or two hours and hosted Exit discards the visitor database.

If the API is missing, unreachable, returns a server error or serves a static HTML route, launching a role starts the browser demo. It stores fictional changes for this site in IndexedDB and keeps the selected role in the current tab across refreshes. Reset restores both gyms to the original sample records. Exit clears the selected role and leaves the browser's fictional records available for the next launch. When a hosted session stops responding, open Demo controls and choose Use Browser Demo. Hosted changes and browser changes are stored separately.

Serve the production build over HTTPS or use localhost. Browser mode uses IndexedDB, Web Locks and WebAssembly. The database assets load when the browser demo starts.

### Vercel

Deploy the repository root with the Vite preset. The included Vercel function forwards `/api/demo/*` to the persistent demo service and preserves the browser's same-origin demo session cookie. [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite)

Use one long-running Node instance, or route each demo cookie to the instance that issued it. Each website origin, including a preview origin, needs a matching `DEMO_PUBLIC_ORIGIN` to use hosted mode.

1. Run `npm ci --omit=dev` and `npm run demo:server` on an always-running Node host that exposes HTTPS. Set `DEMO_HOST=0.0.0.0` if your host requires it and set `DEMO_PUBLIC_ORIGIN` to the Vercel site origin or custom domain without a trailing slash.
2. Set the server-only Vercel environment variable `DEMO_BACKEND_URL` to the Node service HTTPS origin. Use the backend domain alone, with no `/api/demo` suffix. Redeploy the Vercel project after setting it.
3. Open `/api/demo/session` on the Vercel site in a fresh browser. A JSON response with HTTP 401 means the API is reachable and waiting for a demo launch. HTTP 503 means the backend origin is missing or invalid. HTTP 502 means Vercel could not reach the Node service. Launch a role at `/demo` and refresh the dashboard to check that the same session is retained.

## Migration and launch

Apply `202612060015_membership_renewals.sql` and `202612060016_membership_attendance.sql` in order on staging before deploying the new frontend. Confirm the reminder Worker’s scheduled execution and verify consent and phone formatting before using WhatsApp messaging. Online card and bank transfers are staff-recorded payment methods. This change does not add a gateway, move money, apply migrations to production, or configure WhatsApp Cloud API.
