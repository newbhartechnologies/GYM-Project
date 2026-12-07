# Transformation Fitness & Gym

**Strong body. Confident you.** Designed and developed by Newbhar Technologies.

The official club website and membership application use the FitStreak React and Supabase management system for gym operations, attendance and coaching.

## Run locally

Use Node.js 24 and npm. From the project directory, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The public site and role previews at `/demo` work without a live database. The demo uses fictional gyms and works on static deployments without a backend. Browser demo changes persist in IndexedDB and can be reset from Demo controls. The public site reads published content, plans and campaigns from the dedicated Transformation workspace.

## Connect a real workspace

1. Choose a dedicated Supabase development project and apply the migrations in filename order. See [Database](DATABASE.md).
2. Copy `.env.example` to `.env.local`. Set the project URL, public anonymous or publishable key, and frontend URL.
3. In Supabase Auth, enable email/password signups, enable email confirmation, and allow onboarding, recovery, and invitation redirect URLs for your frontend origin. Restart Vite after changing environment variables.
4. The appointed owner uses `/register?setup=owner` to create and verify their account. An authorized database operator adds that verified user ID to `public.transformation_site_provisioners`. The owner can then onboard a separate gym with the reserved slug `transformation-fitness-gym` and the `Asia/Kolkata` timezone. Verify any existing workspace with that slug before connecting it to this site.
5. Generate an invitation from Settings. Share it with the intended recipient. They must sign in with the verified email on the invitation.
6. For check-in, issue a reception QR in a Pro or Business workspace, then scan and confirm with an activated member. Reception can record authorized manual check-ins. Use a secure browser origin for camera permission.

Supabase Auth setup follows the project URL and public-key flow in the official documentation. [Supabase Auth for React](https://supabase.com/docs/guides/auth/quickstarts/react)

In `/admin/website`, publish approved media, opening hours, membership terms, and verified map and WhatsApp settings when available. Configure current prices in `/admin/plans` and dated offers in `/admin/offers`. Staff review public submissions under Admissions and share each generated activation link privately with the corresponding applicant. Owners and receptionists record cash or UPI at reception.

See [the Transformation implementation report](TRANSFORMATION_IMPLEMENTATION.md) for database changes, verification, and launch dependencies.
See [the Smart Gym implementation report](SMART_GYM_IMPLEMENTATION.md) for the latest operational features, permissions and readiness checklist.
See [Membership renewals and demo access](MEMBERSHIP_RENEWALS.md) for the latest migrations, reminder policies and demo hosting instructions.
