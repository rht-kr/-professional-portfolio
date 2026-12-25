# Rohit Kumar Professional Portfolio

A responsive full stack developer portfolio built with React, Vite, Node.js, Express and MongoDB.

The portfolio frontend includes lazily loaded React Three Fiber hero, profile-frame, skills, and
scroll-linked space-tunnel scenes, a portal-exit camera move, kinetic hero typography, magnetic
links and buttons, holographic project-card interactions, GSAP ScrollTrigger transitions, and
Framer Motion text reveals. It preserves the admin-managed project archive and contact API.
WebGL animation pauses when scenes leave view, the browser tab is hidden, or reduced motion is enabled.
The hero also includes a procedural holographic avatar and cinematic portal intro. A GitHub section
reads public profile and repository data from GitHub without credentials, while interface sounds are
opt-in and muted by default.

## Project Structure

- `fronted/`: React and Vite frontend
- `backend/`: Express, MongoDB and JWT API

## macOS Setup

Prerequisites:

- Node.js 20 or newer
- npm
- MongoDB Community Edition or MongoDB Atlas
- Visual Studio Code
- A running MongoDB instance, or a reachable Atlas connection string

Install each app once, copy the backend environment template on a fresh checkout, start MongoDB, then run both apps from the repository root:

```bash
npm install --prefix backend
npm install --prefix fronted
test -f backend/.env || cp backend/.env.example backend/.env
npm run dev
```

The root command waits for the backend health endpoint before starting Vite, so the frontend does not race the API during startup. If a backend or frontend process exits, the root command stops the other process and prints the setup error.

To run the apps separately, use the commands below.

Frontend:

```bash
cd professional-portfolio/fronted
npm install
cp .env.example .env
npm run dev
```

Backend in a second terminal:

```bash
cd professional-portfolio/backend
npm install
cp .env.example .env
npm run seed:admin
npm run dev
```

Set strong, unique values for `JWT_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`. Never commit `.env` files.
The backend connects to MongoDB before it starts listening, so MongoDB must be running and reachable through `MONGO_URI`.

## Local URLs

- Portfolio: `http://localhost:5173`
- Admin login: `http://localhost:5173/admin`
- API: `http://localhost:5001`

## Contact Form Troubleshooting

The contact form submits to `POST /api/contact`. In local development, Vite forwards `/api` requests to `VITE_API_URL` (or `http://localhost:5001` when it is unset), avoiding browser CORS issues. Start MongoDB, then run `npm run dev` from `backend`; the backend must be listening before the form can submit. Check `http://localhost:5001/` for the backend health response and check the backend terminal if startup fails. Email notifications are optional; without Resend settings, valid messages are still saved in MongoDB.

To receive contact notifications by email, add `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` to `backend/.env`, then restart the backend. `CONTACT_FROM_EMAIL` must use a domain verified in Resend for normal delivery. Resend's `onboarding@resend.dev` test sender is restricted to the email address on that Resend account. Keep the API key on the backend; never add it to `fronted/.env` or a `VITE_` variable. The form now reports whether the message was saved, the notification was sent, or the provider rejected it.

## Scripts

Frontend:

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

Backend:

```bash
npm run dev
npm start
npm run seed:admin
```

## Before Deploying

- Add verified repository and live-demo URLs for RideGo, Bakery Website, and Memory Match Mania when available.
- Set `VITE_API_URL` to the deployed backend URL for the projects archive and contact form.
- The portfolio assistant answers from local verified portfolio information by default. To enable AI responses, set `AI_API_KEY` on the backend (and optionally `AI_MODEL`); never expose the key in frontend environment variables.
- To send contact-form notifications by email, configure a verified Resend sender with `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` on the backend. Messages continue to be saved in MongoDB when email delivery is not configured.
- Keep `fronted/public/Rohit-Kumar-Resume.pdf` up to date.

## API Routes

Public:

- `GET /api/projects`
- `GET /api/projects/:id`
- `POST /api/contact`
- `GET /api/assistant/status`
- `POST /api/assistant`
- `POST /api/auth/login`

Protected with a Bearer JWT:

- `POST /api/projects`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`
- `GET /api/admin/stats`
- `GET /api/admin/messages`
- `PATCH /api/admin/messages/:id/read`
- `DELETE /api/admin/messages/:id`

## MongoDB Atlas

1. Create a MongoDB Atlas cluster and database user.
2. Add an appropriate network access rule.
3. Copy the connection string into `backend/.env` as `MONGO_URI`.
4. Run `npm run seed:admin` once.

## Deploy to Vercel and Render

Frontend on Vercel:

1. Import the repository.
2. Set the root directory to `fronted`.
3. Set `VITE_API_URL` to the deployed Render API URL.
4. Deploy.

Backend on Render:

1. Create a Web Service with root directory `backend`.
2. Use `npm install` as the build command and `npm start` as the start command.
3. Add `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CLIENT_URL`, and `NODE_ENV=production`. Add `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` if contact email delivery is enabled.
4. Set `CLIENT_URL` to the Vercel frontend URL.
# -professional-portfolio
