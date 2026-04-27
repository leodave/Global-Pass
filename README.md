# GlobalPass Frontend

Next.js 16 App Router with TypeScript, Tailwind CSS, and JWT authentication.

## Structure

```
app/
├── (main)/
│   ├── home/              Landing page with service overview
│   ├── booking/           Browse static service catalog, select & pay
│   ├── booking/[id]/      Service detail page
│   ├── payments/          Upload payment proof
│   ├── my-bookings/       User's booking history & status
│   ├── admin/bookings/    Admin: all bookings table view
│   ├── admin/payments/    Admin: review & approve/reject payments
│   ├── profile/           User profile & password change
│   ├── login/             Login page
│   ├── signup/            Registration page
│   ├── contact/           Contact form
│   ├── support/           Help & FAQ
│   └── rate-calculator/   Currency exchange rates
├── api/
│   ├── proxy/[...path]/   Proxy all API calls to backend (port 8080)
│   └── rates/             Exchange rate API
components/
├── AuthGuard.tsx          Route protection (redirects to login)
├── Navbar.tsx             Navigation (different links for user vs admin)
├── Footer.tsx             Site footer
├── Toast.tsx              Toast notifications
└── Skeleton.tsx           Loading skeletons
lib/
├── api.ts                 API client (auth, bookings, payments, users, contact)
├── auth-context.tsx       Auth state management (JWT + localStorage)
├── services.ts            Static service catalog (38 services)
└── types.ts               TypeScript interfaces & validation helpers
```

## Key Features

- **Static services** — 38 services defined in `lib/services.ts`, no API call needed
- **Proxy route** — All backend calls go through `/api/proxy/` to avoid CORS issues
- **Admin routing** — Admins see Bookings + Payments tabs; users see Services + My Bookings
- **Auth guard** — Protected pages redirect to login if no token
- **Dark mode** — Theme toggle with system preference detection

## Running

```bash
pnpm install
pnpm dev
```

Runs at http://localhost:3000

## Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8080
```
