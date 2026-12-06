# R1 Fitness Club implementation

The public routes serve a single club. The existing workspace, Supabase Auth, attendance, streak, rewards, coaching, payments, and permission model remain tenant scoped.

1. Apply the R1 visual identity and replace the public software marketing pages.
2. Add owner publishing, public membership data, contact enquiries, and online admissions.
3. Connect admissions to reception review, membership creation, and secure account activation.
4. Test the migration and browser journeys. Configure verified club assets, public business details, hosted Auth, and external integrations in a staging environment before launch.

Public requests resolve the reserved `r1-fitness-club` slug on the server. An authorized database operator must provision the appointed owner in `club_site_provisioners` before onboarding can claim that slug. For an existing workspace, the operator can assign it after verifying its identity. Publish genuine club content through Admin → Website management. The default site uses the supplied name, tagline and headline, with a typography-led hero until approved media is published.

## Review and publish

- The authorized club logo, photographs, verified contact details, current prices, and trainer details were absent from the attachment. Publish those items after the club owner approves them. The text mark and launcher icon provide temporary identification.
- Website Management saves draft content separately from the published snapshot. Media uploaded to the public media bucket is publicly accessible by URL. Upload approved publication assets only.
- Reception can approve or decline an application. Approval atomically creates the member, membership history, notification and email-bound activation code. Share the invitation privately. Approval preserves the quoted amount and records no payment. Actual fee collection goes through the staff Payments workspace.
- Public email-based throttling and pending-application uniqueness are implemented. Add deployment-layer abuse protection for anonymous forms before launch.
- Razorpay checkout and webhook verification, WhatsApp Cloud API, private member photo storage, structured coaching builders, and real-device PWA and QR verification remain open. The existing scheduled Worker handles in-app reminders after hosted configuration.

## Local verification

ESLint, TypeScript, the production build, the embedded PostgreSQL suite, and all nine Playwright tests passed. The tests covered the reserved R1 slug, draft isolation, plan publication, admissions approval and invitation redemption, existing attendance protections, the BMI calculator, protected admin routes, and layouts from 320px to 1920px. Supabase Storage policies, hosted email delivery, physical-device scanning and live integrations still require staging verification.
