# Application API

The browser calls Supabase using the public project key and the user’s authenticated session. Row-level security filters table reads. PostgreSQL RPCs enforce sensitive mutations.

| RPC | Purpose | Access |
| --- | --- | --- |
| `create_gym` | Create a gym and its initial trial and plan | Authenticated |
| `save_member`, `renew_membership` | Admission, updates and membership history | Owner and reception, with owner-only status restrictions |
| `issue_activation`, `assign_trainer` | Email-bound invitations and trainer assignment | Owner |
| `accept_activation` | Redeem a matching invitation | Invited user with verified email |
| `collect_payment` | Record an authorized cash or UPI payment against a membership balance | Owner and reception |
| `issue_qr`, `check_in` | Issue a branch QR and record a verified visit | Staff issue, member scans, staff manual entry |
| `correct_attendance` | Remove an incorrect visit and record the reason | Owner |
| `member_streak`, `leaderboard`, `set_leaderboard` | Read authorized metrics and update ranking participation | Gym roles, with member-only opt-in |
| `submit_enquiry` | Store a demo request | Public |
| `manage_subscription`, `manage_plan`, `resolve_ticket` | Manage trial access, plan configuration, and support resolution | Newbhar platform admins |
| `get_r1_website` | Return the R1 published snapshot and visible active membership plans | Public |
| `submit_r1_admission`, `submit_r1_enquiry` | Submit a club application or website enquiry | Public |
| `save_club_website` | Save a tenant draft or publish its snapshot | Owner |
| `review_club_admission` | Decide an application and create a membership and activation code upon approval | Owner and reception |
| `issue_member_card`, `check_in_member_card` | Issue a short-lived identity token and use the verified attendance transaction | Member issues, owner or receptionist records |
| `set_staff_suspension`, `update_branch` | Change staff access or branch details | Owner |
| `save_smart_club_website` | Save website content with the trial flag | Owner |
| `complete_workout` | Record assigned workout completion once per local day | Member |
| `schedule_training_local`, `set_training_status` | Book or update training sessions | Owner or assigned trainer |
| `record_payment_refund` | Record an issued refund with an idempotent request UUID | Owner |
| `request_membership_renewal`, `review_membership_renewal` | Request and review renewals | Member requests, owner or reception reviews |
| `process_membership_renewal` | Append a term and renewal timeline entry, optionally recording a payment in the same transaction | Owner, manager or receptionist |
| `configure_renewal_policy` | Set in-app reminder offsets, the click-to-chat template and expired attendance policy | Owner |
| `mark_notification_read` | Store the requesting user's read receipt for an authorized notification | Member or authorized gym staff |
| `override_membership_attendance` | Authorize a manual expired membership check-in with a reason | Owner, manager or receptionist |

The `request` UUID for renewal and manual collection identifies a logical submission. Retry a failed or uncertain request using the same UUID and arguments. QR check-in returns an error field for failed QR validation so attempt counters are preserved.
