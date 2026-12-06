# Database

Apply the SQL files in `supabase/migrations` to a dedicated Supabase development database in timestamp order using the Supabase CLI or SQL editor. The migrations expect Supabase’s existing `auth.users`, `auth.uid()`, `anon` and `authenticated` roles.

Gym-scoped tables cover role assignments, branch identity, members, plans, membership history and freezes, attendance, QR sessions, milestones, coaching, payments, expenses, notifications, trial records, and audit entries. Composite foreign keys bind sensitive relationships to a gym. Payments and expenses store paise as integers.

Workspace onboarding creates the initial owner and branch in one transaction. Staff and member roles are granted through one-use, email-bound invitations that expire after 24 hours. Platform access is provisioned by an authorized database operator who inserts the verified user ID into `public.platform_admins`.

The attendance uniqueness constraint covers gym, member, and local date. Check-in locks the member, validates membership and QR eligibility, inserts the attendance record, updates the longest streak, and evaluates achievement milestones in one transaction. The owner correction function records the reason in the audit log and recalculates affected metrics.

The current schedule is used to derive historic streak segments. Date-versioned schedule policy and retention jobs are pending.
