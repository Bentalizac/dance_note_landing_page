# Landing Page Spec

## Purpose

The landing page lives at `dance-note.com` (root domain). It is a TypeScript/React site — not Flutter. The Flutter app lives at `app.dance-note.com` and is for authenticated users only.

The landing page has two jobs:
1. **Marketing** — explain the product and convert visitors to sign-ups.
2. **Auth entry point** — login and registration so users never need to navigate directly to the Flutter app to get in.

---

## Stack

Built on the existing `marketing_page` prototype (React + Vite + TypeScript, no framework). Extend it rather than starting from scratch. Key additions over the prototype:

- Login and registration forms (new pages/modals)
- API integration to the FastAPI backend
- Auth cookie handoff to `app.dance-note.com`
- React Router (or file-based routing via a minimal setup) for `/login`, `/register`, `/invite`

---

## Color Scheme

Use the **dark marketing scheme** already established in the prototype:

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-dark` | `#0f0f0f` | Page background |
| `--bg-medium` | `#232323` | Cards, input fills, nav |
| `--accent` | `#c370df` | Primary buttons, links, highlights |
| `--accent-hover` | `#e38fff` | Button hover state |
| `--text-primary` | `#ffffff` | Headlines, body |
| `--text-secondary` | `#a0a0a0` | Subtitles, labels, helper text |
| `--error` | `#de3737` | Validation errors |

This is intentionally different from the warm cream Flutter app palette. The contrast reinforces the separation between the marketing site and the product.

---

## Pages / Routes

### `/` — Home (marketing)

Sections in order, carried over from the prototype with polish:

1. **Nav** — logo left, `Features` / `How It Works` anchor links center, `Log In` and `Get Started` buttons right.
2. **Hero** — headline, subheadline, primary CTA (`Get Started Free` → `/register`), secondary CTA (`See How It Works` → `#how-it-works`).
3. **Features** — 6-card grid (Video Upload, AI Analysis, Routine Tracking, Detailed Feedback, Progression History, Secure & Private).
4. **How It Works** — 3-step sequence (Upload → Analyze → Review & Improve).
5. **Call to Action** — Replace the email-capture form from the prototype with a `Get Started Free` button → `/register`.
6. **Footer** — brand name, copyright, links to Privacy Policy and Terms of Service (pages TBD).

### `/login` — Login

- Email + password form.
- Calls `POST /api/v1/auth/login`.
- On success: backend sets HTTP-only refresh token cookie scoped to `.dance-note.com`; frontend stores the access token in memory; redirects to `app.dance-note.com`.
- Inline validation: non-empty email, valid email format, non-empty password.
- Server errors: show message from response (e.g. "Incorrect email or password").
- Link to `/register`.
- Link to forgot password (placeholder — feature TBD).

### `/register` — Registration

- Fields: Email, Username, Password, optional First Name, optional Last Name.
- Calls `POST /api/v1/auth/register`.
- On success: auto-login via `POST /api/v1/auth/login`, then `PATCH /api/v1/users/me/info` if first/last name were provided, then redirect to `app.dance-note.com`.
- Inline validation mirrors backend rules: email format, username 3–50 chars, password min 8 chars.
- Server errors: surface 409 (email/username taken) and 400 (validation) distinctly.
- Link to `/login`.

### `/invite` — Invite Acceptance

Handles invite links of the form `/invite?token=<token>`.

- On load: call `GET /api/v1/invites/lookup?token=<token>` to validate the invite and retrieve the invitee email.
- If valid and user not logged in: show registration form pre-filled with the email (read-only). Fields: Username, Password, optional First/Last Name.
- Calls `POST /api/v1/auth/register-with-invite`.
- On success: redirect to `app.dance-note.com` (user is immediately logged in — the endpoint returns tokens directly).
- If invite is invalid/expired: show error state with a link back to `/register`.

---

## Auth Flow Detail

The Flutter app at `app.dance-note.com` picks up the session automatically via the refresh token cookie:

1. Landing page login/register sets cookie: `Domain=.dance-note.com`, `HttpOnly`, `SameSite=Lax`.
2. Redirect to `app.dance-note.com`.
3. Flutter app calls `POST /api/v1/auth/refresh` on startup — cookie is present, returns a new access token.
4. Flutter proceeds as if the user logged in through the app directly.

No token passing in the URL. No shared localStorage. The cookie does the work.

---

## API Integration

All API calls go to the backend base URL (configurable via environment variable, e.g. `VITE_API_BASE_URL`).

Relevant endpoints:

| Method | Path | Used by |
|--------|------|---------|
| `POST` | `/api/v1/auth/login` | Login page |
| `POST` | `/api/v1/auth/register` | Register page |
| `POST` | `/api/v1/auth/register-with-invite` | Invite page |
| `PATCH` | `/api/v1/users/me/info` | Post-registration (first/last name) |
| `GET` | `/api/v1/invites/lookup` | Invite page validation |

Use `fetch` with `credentials: 'include'` on all auth calls so the browser sends/receives cookies cross-origin.

---

## Component Structure

Extend the existing prototype structure:

```
src/
  components/
    Nav.tsx               # Updated — add Log In / Get Started buttons
    Hero.tsx              # Minor copy polish
    Features.tsx          # Carry over as-is
    HowItWorks.tsx        # Carry over as-is
    CallToAction.tsx      # Replace email form with CTA button
    Footer.tsx            # Add Privacy / ToS links
  pages/
    Home.tsx              # Composes the marketing sections
    Login.tsx             # Login form page
    Register.tsx          # Registration form page
    Invite.tsx            # Invite acceptance page
  services/
    api.ts                # Typed fetch wrappers for auth endpoints
  config.ts               # VITE_API_BASE_URL, APP_URL (app.dance-note.com)
  index.css               # Existing dark design tokens — extend, don't replace
  main.tsx                # Add router
  App.tsx                 # Route definitions
```

---

## What Is NOT in Scope

- The Flutter app itself — no changes needed there.
- Pricing page — TBD.
- Blog or docs — TBD.
- Social login (Google, Apple) — TBD.
- Forgot password / password reset — placeholder link only, feature TBD.
- Analytics/tracking — TBD.
