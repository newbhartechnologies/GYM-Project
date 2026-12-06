# FitStreak architecture

React serves the public site, isolated demo and authenticated workspaces. Supabase Auth establishes identity. PostgreSQL row-level security controls reads, and transactional RPCs control sensitive writes. Amounts use integer paise. Gym-local dates govern membership and attendance.

## Implementation sequence

1. Establish design tokens, public routes, authentication, workspace selection and tenant schema.
2. Connect admissions, membership plans, renewals, payments and receipts.
3. Add rotating QR sessions, manual check-in, schedule-aware streaks and member engagement.
4. Expand coaching, branch operations and platform administration.
5. Add payment gateway, messaging, scheduled jobs and subscription enforcement. Validate these in sandbox accounts.
6. Verify isolation, critical concurrency, responsive layouts and recovery before a pilot deployment.

External dependencies include a configured Supabase environment, an approved Razorpay merchant arrangement, WhatsApp credentials and approved templates, and Cloudflare hosting. See IMPLEMENTATION_STATUS.md for delivery status.
