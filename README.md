# Tribal Apps website

Bilingual (EN/ES) portfolio site for Tribal Apps, a remote-first digital studio.

- `apps/web`: React, Vite, TypeScript, React Router, Tailwind CSS
- `apps/api`: NestJS, TypeScript, contact endpoint sending mail over SMTP

## Setup

Requirements: Node 20 (see `.nvmrc`) and npm 10+.

```bash
npm install
npm run dev        # API on http://localhost:3001, web on http://localhost:5173
```

Open http://localhost:5173/en or http://localhost:5173/es. The Vite dev server proxies `/api` to the API.

### Root scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the API and web app together |
| `npm run typecheck` | Strict TypeScript check in both apps |
| `npm run lint` | ESLint for the whole repo |
| `npm run test` | Vitest (web) and Jest (API) |
| `npm run build` | Builds the API (`nest build`) and web app (`vite build`) |
| `npm run check` | Lint, typecheck, test, and build |
| `npm run start -w apps/api` | Runs the built API |

## Environment variables

The API reads its settings from `apps/api/.env`. Copy the template and fill it in:

```bash
cp apps/api/.env.example apps/api/.env
```

| Variable | Purpose |
| --- | --- |
| `PORT` | API port (default `3001`) |
| `TRUST_PROXY` | Set to `true` only behind one reverse proxy, so rate limits use the client IP |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | SMTP server used to deliver inquiries. `SMTP_SECURE=true` for port 465, `false` for 587 |
| `CONTACT_FROM_EMAIL` | Sender address shown in delivered emails |
| `CONTACT_TO_EMAIL` | Mailbox that receives inquiries |

If `SMTP_HOST`, `CONTACT_FROM_EMAIL`, or `CONTACT_TO_EMAIL` is missing, `POST /api/contact` returns `503 NOT_CONFIGURED`. If the SMTP server rejects the message, it returns `502 DELIVERY_FAILED`. The form shows success only after the SMTP server accepts the message.

### Contact endpoint

`POST /api/contact` with JSON `{ name, email, service?, message }`.

- `201 { "status": "sent" }` on success
- `400 VALIDATION_ERROR` with a `fields` list for invalid input
- `429` after 5 requests per minute from one client
- `502` or `503` as described above

## Where to edit content

All site copy lives in `apps/web/src/content/`:

- **Copy (EN/ES):** `copy.ts` for the hero, services, process, contact, navigation, and page titles.
- **Selected work:** `projects.ts`. Add real entries to `projects`. While the list is empty the section and its nav links are hidden in production.
- **Client reviews:** `reviews.ts` lists the LinkedIn screenshots and reviewer names. Screenshot files live in `apps/web/src/assets/reviews/`.
- **Team and portraits:** `team.ts`. Replace the initials fallback by setting `photo` to an imported image, and put the image file in `apps/web/src/assets/`. Set `links` for optional social links, or leave it empty.
- **Contact details:** the site does not publish an email address. The inquiry form delivers to `CONTACT_TO_EMAIL` on the server, set to `francoariel1492@gmail.com` in `apps/api/.env.example`. Change it in your own `apps/api/.env` if the inbox moves.
- **Logo and brand images:** `apps/web/src/assets/`.

## Production hosting and SPA routing

`/` redirects to `/en`. The app uses client-side routes (`/en`, `/es`), so the host must serve `index.html` for unknown paths:

- **Netlify or Cloudflare Pages:** `apps/web/public/_redirects` is copied into the build and already contains `/ /en 302` and `/* /index.html 200`.
- **nginx:** `try_files $uri /index.html;` in the site's `location /` block.
- **Other hosts:** configure a rewrite of all paths to `index.html` with a 200 status.

Run the API as a separate service, and route `/api/*` on the same domain to it. The web app calls the relative `/api/contact` path.

## Notes

- Theme follows the device setting by default, and manual changes are remembered in local storage. The theme is applied before React renders to avoid a flash.
- Motion respects `prefers-reduced-motion`.
- The API pins `@nestjs/throttler` to 6.5.0 and Nest to 11.x. Nest 12 is ESM-only and would break the Jest setup, and throttler 6.6+ requires Nest 12.
