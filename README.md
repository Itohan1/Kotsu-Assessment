# Kotsu

A small React + TypeScript app for the Kotsu front-end assessment: an email +
6-digit PIN onboarding/login flow and the dashboard a user lands on afterwards.

> Heads up: the test API is on a free host that sleeps when idle, so the **first**
> request after a pause can take ~30 seconds to respond. The UI shows a
> "server is waking up" hint while it waits.

## Features

- **Email-first auth** — one _Sign in / Create account_ action: the app checks
  the email against the API and routes you to either _enter your PIN_ (existing
  account) or _create a PIN_ (new account).
- **6-digit PIN** — segmented, masked input with paste, backspace and arrow-key
  support. New users set and confirm their PIN on a single screen before the
  account is created.
- **Persistent session** — the token is stored in `localStorage` and the session
  is rehydrated from `GET /me` on every refresh.
- **Protected routes** — signed-out users hitting protected pages are redirected
  to the start; signed-in users are kept out of the login flow.
- **Sign out** — a confirmation dialog, then calls the API and clears the local
  session.
- **Guest mode** — "Continue as a guest" lets you explore the dashboard with demo
  data (no token). Gated actions guide guests through a sign-up/KYC flow.
- **Onboarding flow** — finish-setup (email + one-time code), create login PIN,
  and a manual address/KYC details step, with an "Account verified" screen.
- **KYC states** — a contextual dashboard banner (complete profile / under
  review / unlocked), an inactive zero-balance card until KYC is approved, and
  modals that gate Send/Transaction by KYC status.
- **Dashboard** — balance card (with hide/show + other-currency modal), quick
  actions, market rate (with a currency-pair picker), notifications dropdown, and
  a profile/account menu.
- **More / Profile** — desktop dropdown vs. mobile page: edit profile (name +
  avatar), toggle notifications, and sign out.
- **Loading & error states** — inline spinners, a friendly cold-start hint, and a
  clear "Incorrect PIN" message surfaced straight from the API.
- **Responsive** — bottom nav + single column on phones; a left sidebar and
  multi-column layout on desktop. Auth uses a split brand/login layout.

## Tech

- React 19 + TypeScript, built with Vite
- Redux Toolkit + RTK Query for state and data fetching
- React Router for routing and route guards
- Formik + Yup for forms and validation
- react-hot-toast for notifications
- Plain CSS with design tokens (no UI framework, to keep it lightweight)
- `@/` path alias mapped to `src/`

## Getting started

```bash
npm install
cp .env.example .env   # optional – falls back to the hosted test API
npm run dev
```

Open the printed local URL (default http://localhost:5173).

Sign in with the test account:

- **Email:** `ada@kotsu.test`
- **PIN:** `123456`

`ada@kotsu.test` is treated as a KYC-approved demo account (see note under
[Demo data & test-API quirks](#demo-data--test-api-quirks)). Or enter any new
email to walk through the create-a-PIN onboarding flow, or pick **Continue as a
guest** to explore with demo data.

### Scripts

| Command             | Description                          |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the dev server                 |
| `npm run build`     | Type-check and build for production   |
| `npm run preview`   | Preview the production build          |
| `npm run typecheck` | Run the TypeScript compiler only     |

### Environment

| Variable            | Default                                       | Purpose            |
| ------------------- | --------------------------------------------- | ------------------ |
| `VITE_API_BASE_URL` | `https://frontend-dev-test-o99c.onrender.com` | Base URL of the API |

## API used

Discovered against the test server:

| Endpoint            | Method | Body            | Returns                              |
| ------------------- | ------ | --------------- | ------------------------------------ |
| `/auth/email`       | POST   | `{ email }`     | `{ ok, exists }`                     |
| `/auth/set-pin`     | POST   | `{ email, pin }`| `{ token, user }` (onboarding)       |
| `/auth/login`       | POST   | `{ email, pin }`| `{ token, user }` (401 on wrong PIN) |
| `/me`               | GET    | _(Bearer)_      | `{ user }`                           |
| `/auth/logout`      | POST   | _(Bearer)_      | `{ success }`                        |

## Project structure

The layout follows a feature-scalable convention (mirroring our larger apps):
state lives in `store/` split into `features` (slices) and `services` (RTK Query
APIs), domain types in `types/*.types.ts`, and UI grouped by feature.

```
src/
  components/        Reusable + feature-grouped UI
    auth/            AuthLayout, AuthBrandPanel
    dashboard/       BalanceCard, QuickActions, MarketRate, KycBanner,
                     KycPendingModal, KycRequiredModal, PaymentProviderModal,
                     CurrencyModal, CurrencyPairModal
    layout/          Header (account menu + notifications), BottomNav (sidebar)
    more/            MoreMenu (desktop dropdown), ProfileForm
    wrapper/         ScreenWrapper
    icons/           Shared SVG icon set
    Button, Input, PinInput, Modal, ConfirmDialog, Switch, Loader, Spinner,
    Logo, EmptyState
  constants/         API_URL, storage keys, PIN length, app name
  hooks/             useSessionBootstrap, useSlowRequestHint, useSignOut (+ barrel)
  routes/            AppRoutes + ProtectedRoute / PublicOnlyRoute guards
  screens/           Route-level screens
    auth/            EmailScreen, LoginScreen, CreatePinScreen
    onboarding/      FinishSetupScreen, CreateLoginPinScreen, AddressScreen,
                     EnterAddressScreen
    dashboard/       DashboardScreen
    transactions/    TransactionsScreen
    more/            MoreScreen
    profile/         ProfileScreen
    kyc/             VerifiedScreen
  store/
    features/        authSlice (session, auth-intent, guest & onboarding state)
    services/        auth.ts (RTK Query: checkEmail, login, setPin, getMe, logout)
    hooks/           typed useAppDispatch / useAppSelector
    listeners.ts     persists the token on login / clears on logout
    store.ts         configureStore + root reducer (resets on logout)
  types/             auth.types.ts (models + request/response contracts)
  utils/             formatting, name-from-email, masking, storage, API errors
  validations/       Yup schemas (email, PIN, create-PIN)
  styles/            Global stylesheet + design tokens
  App.tsx, main.tsx
```

### How auth state flows

1. `EmailScreen` calls `checkEmail` → stores `{ email, mode }` in the auth slice
   and routes to `LoginScreen` (existing) or `CreatePinScreen` (new).
2. A successful `login` / `setPin` dispatches `setCredentials`; a listener
   persists the token to `localStorage`.
3. On startup `store.ts` restores the token and `useSessionBootstrap` validates
   it via `GET /me`, hydrating the user (this is what survives refreshes).
4. Route guards read `auth.status` (`booting` / `authenticated` /
   `unauthenticated`) to protect or redirect.
5. `logout` resets the whole store (clearing RTK Query cache) and the listener
   clears storage.
6. **Guest mode:** `continueAsGuest` sets demo data with no token and an
   `pendingOnboarding` flag, so the post-auth onboarding/KYC screens are routed
   through before the dashboard.

## Demo data & test-API quirks

The test API is a lightweight stub, so a few things are normalised on the client
(in `authSlice`'s `normalizeUser`) to keep the experience believable:

- **Placeholder identity.** The API returns the same `name: "Ada"`, a fixed
  balance, and a `pending` KYC status for **every** account. Only
  `ada@kotsu.test` (listed in `ALWAYS_VERIFIED_EMAILS`) keeps that identity and
  is forced to **KYC-approved**. Any other account gets a display name derived
  from its email and an `unverified` KYC status.
- **Fresh balances.** A newly created account starts at `₦0` rather than the
  stubbed demo balance.
- **No OTP/FX endpoints.** The finish-setup one-time-code step is verified via
  the login endpoint, and currency/market-rate figures are static demo values.

## Deploying

The app is a static SPA. Both configs are included with the catch-all rewrite
that SPA routing needs:

- **Vercel:** import the repo (`vercel.json` handles rewrites). Build:
  `npm run build`, output: `dist`.
- **Netlify:** build `npm run build`, publish `dist` (`netlify.toml` /
  `public/_redirects` handle the rewrite).

Set `VITE_API_BASE_URL` if you point at a different API.

## What I'd improve with more time

- **Real dashboard data.** The API only exposes the user object (and returns a
  shared placeholder for it), so balances, market/FX rates, transactions and KYC
  state are demo values normalised on the client. With real account, KYC,
  transactions and FX endpoints I'd wire these up with proper
  loading/empty/error states and drop the client-side overrides.
- **Token refresh & expiry handling.** Right now a `401` on any authed request
  signs the user out. I'd add a small response interceptor to handle expiry more
  gracefully and, if the API supported it, silent refresh.
- **Storage hardening.** `localStorage` is convenient and survives refreshes, but
  for production I'd prefer an httpOnly cookie set by the backend to reduce XSS
  exposure.
- **Tests.** Unit tests for the API client and PIN input, plus a couple of
  integration tests (login success, wrong PIN, refresh-stays-signed-in) with
  Vitest + Testing Library and a mocked API.
- **Accessibility & polish.** More thorough focus management between PIN steps,
  reduced-motion handling, and a forgot-PIN path.
- **Design fidelity.** The UI follows the provided Figma/screen designs for the
  auth and dashboard flows; a few secondary screens are a sensible take rather
  than a pixel match. Happy to align them to the exact design.
