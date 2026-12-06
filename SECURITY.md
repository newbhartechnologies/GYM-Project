# Security

Gym identifiers and roles are checked again in database policies and functions. Staff who have access to several gyms receive only their authorized affiliations. Reception cannot read expenses. Trainer access to people, attendance and coaching is assignment-scoped. Member finance access is restricted to their own records.

QRs contain random UUIDs bound to a gym and branch. Tokens expire after 45 seconds. Scan attempts are limited per authenticated user and attendance is unique per gym-local day. A shared QR may still be scanned remotely while valid.

Public enquiries require abuse controls before launch. Scheduled cleanup and a retention policy for invitations, QR attempt records, audit events and notifications are pending. Privacy exports and erasure workflows also remain pending.

Keep service role credentials and payment or messaging secrets in a server secret manager. PWA caching is restricted to static assets and a public offline page. Verify Supabase recovery redirects and email confirmation in the destination project.
