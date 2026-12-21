# CareSync Client

**CareSync** is a role-based telehealth and specialist booking platform. Patients find verified doctors, pick guaranteed slots, pay with SSLCommerz and get consultations in person or online. Doctors manage schedules, queues, prescriptions and earnings. Admins verify doctors and audit the platform.

- **Live site:** https://caresync-health.vercel.app
- **Server repo:** https://github.com/SaifulIslam48/caresync-server
- **Client repo:** add your public GitHub link here

## Test credentials
| Role | Email | Password |
|---|---|---|
| Admin | admin@caresync.com | Admin@1234 |
| Doctor (Operator) | doctor@caresync.com | Doctor@1234 |
| Patient | patient@caresync.com | Patient@1234 |

## Key features
- Animated hero slider with specialist search, department cards, featured doctors from MongoDB, how-it-works, trust metrics and testimonial slider
- Doctor catalog with compound filters (department, fee range, city, mode), sorting and server-side pagination
- Slot booking with double-booking protection, then Stripe Checkout payment with `/payment/success`, `/payment/fail` and `/payment/cancel` pages
- Patient dashboard: appointments, cancel, pay pending, prescriptions, ratings, payment history with PDF receipts, saved specialists
- Doctor dashboard: slot management (no overlaps), patient queue, attendance, progress, digital prescriptions, MongoDB-aggregated analytics
- Admin dashboard: doctor verification, users and roles, appointments, transaction audit, departments, support tickets, platform analytics
- AI Health Assistant with triage guidance, suggested department and doctors, and safety disclaimers
- JWT auth with role guards, Google login, session restored on refresh, dark/light theme, toast notifications (no browser alerts)

## Local setup
```bash
git clone <this-repo>
cd caresync-client
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
```
Start the server repo first (`npm run seed && npm run dev`, runs on port 5000).

## Environment variables (`.env.local`)
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the deployed CareSync API |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Google OAuth client id (same as server `GOOGLE_CLIENT_ID`) |
| `NEXT_PUBLIC_IMGBB_KEY` | ImgBB key for profile photo uploads |

## Deploy on Vercel
1. Import the repo in Vercel (framework: Next.js).
2. Add the three variables above and deploy.
3. On the server project set `CLIENT_URL` to this site's URL and `SERVER_URL` to the API URL, then redeploy.

## Tech stack
Next.js 15 (App Router), Tailwind CSS v4, Framer Motion, Lucide icons, Sonner toasts, Stripe Checkout.
