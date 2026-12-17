<div align="center">

# Mohamed Faik Alnazly — Portfolio

**A full-stack personal portfolio with a built-in admin dashboard.**
Every word, project, skill and image on the site is editable from `/admin` — no redeploys, no code changes.

`React 18` · `Vite` · `Material UI` · `Node.js` · `Express` · `PostgreSQL (Neon)` · `Vercel` · `Render`

</div>

---

## Overview

This is a **monorepo** holding both halves of the portfolio:

| Folder | What it is | Hosted on |
|---|---|---|
| [`client/`](client) | Single-page React app: the public site + the admin dashboard | **Vercel** |
| [`server/`](server) | REST API (modular monolith) with JWT-protected admin endpoints | **Render** |
| — | PostgreSQL database | **Neon** |

The site starts **empty** by design. After the first deploy you log in at `/admin` and fill in your profile, skills, projects, experience, education, certificates, and the texts of every section (navbar, hero, about, contact, footer).

## Features

**Public site**
- Hero, About, Skills, Projects (category filter + image gallery), Experience, Education, Certificates, Contact
- Dark / light theme, RTL-aware, fully responsive
- Downloadable résumé (PDF), social links, animated sections
- Contact form → stored in the database (+ optional email notification via SMTP), rate-limited against spam

**Admin dashboard (`/admin`)**
- JWT login, change password / username
- Edit profile, section texts, skills, projects, experience, education, certificates
- Image uploads (avatar, project covers/galleries) and résumé PDF upload → Cloudflare R2
- Inbox for contact-form messages (read / delete)

**Performance**
- The whole public site loads from **one request** (`GET /api/portfolio`) that starts before React mounts
- gzip, ETag revalidation (`304`) so edits appear immediately yet repeat visits stay cheap
- Code-split admin bundle and below-the-fold sections

## Architecture

```
Browser ──► Vercel (client, static)
   │
   └──► Render (server, Express) ──► Neon (PostgreSQL)
                    └──► Cloudflare R2 (images / PDF)
```

### Server — modular monolith
One deployable, split internally into self-contained feature modules:

```
server/src/
├── app.js                    Express setup: security, CORS, rate limits, error handling
├── modules/
│   ├── index.js              module registry (the only file that lists every module)
│   ├── auth/                 admin login, JWT, `protect` guard
│   ├── profile/  settings/   singleton records
│   ├── skills/  projects/  experience/  education/  certificates/
│   ├── contact/  uploads/
│   └── portfolio/            read-only aggregate → GET /api/portfolio
│         each module: *.model.js · *.service.js · *.controller.js · *.routes.js · index.js (public interface)
├── shared/                   config (db, storage) · middleware · utils — no business logic
└── seed/                     creates the admin user and empty singleton rows
```

Rules, enforced by `npm run check:boundaries`:
1. A module talks to another module **only through its `index.js`** (e.g. `portfolio` calls `projects.service.list()`, never `projects.model`).
2. `shared` never imports from a feature module.
3. A module owns its tables — no cross-module queries.

To add a feature: create `modules/<name>/` with an `index.js` exporting `{ mountPath, router, models }` and add one line to `modules/index.js`.

### Client
```
client/src/
├── components/   layout (Navbar, Footer) · sections (Hero … Contact) · common
├── context/      ThemeContext, SiteDataContext (profile + settings, shared)
├── services/     api.js (axios, retry for cold starts) · portfolioService.js (cached single fetch)
├── pages/        HomePage · AdminLogin · AdminPage (lazy-loaded)
└── theme/        MUI theme
```

## API

Base URL: `https://<your-service>.onrender.com/api`. 🔒 = requires `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Liveness + DB status (use for uptime pings) |
| GET | `/portfolio` | **Everything** the public site needs in one response |
| POST | `/auth/login` | Admin login → JWT |
| GET / PUT 🔒 | `/auth/me`, `/auth/change-password`, `/auth/update-username` | Account |
| GET / PUT 🔒 | `/profile` | Profile (singleton) |
| POST 🔒 | `/profile/resume` | Upload résumé PDF |
| GET / PUT 🔒 | `/settings` | Navbar / hero / about / contact / footer texts |
| GET · POST 🔒 · PUT 🔒 · DELETE 🔒 | `/skills` `/projects` `/experience` `/education` `/certificates` | Collections (`/projects?category=&technology=`, `/projects/:id`) |
| POST | `/contact` | Public contact form (5 / 15 min per IP) |
| GET · PUT 🔒 · DELETE 🔒 | `/contact`, `/contact/:id/read`, `/contact/:id` | Inbox |
| POST 🔒 | `/uploads/image` | Upload an image |

## Local development

Requirements: Node ≥ 18 and a PostgreSQL database (local, or a free [Neon](https://neon.tech) project).

```bash
git clone https://github.com/mohamedhamza781/Portfolio-MohamedFaik.git
cd Portfolio-MohamedFaik

# server
cd server
cp .env.example .env          # fill DATABASE_URL, JWT_SECRET, ADMIN_PASSWORD, ...
npm install
npm run seed                  # creates tables + the admin user
npm run dev                   # http://localhost:5000/api/health

# client (second terminal)
cd client
cp .env.example .env          # VITE_API_BASE_URL=http://localhost:5000/api
npm install
npm run dev                   # http://localhost:5173  (admin: /admin/login)
```

### Server environment variables

| Variable | Required | Notes |
|---|---|---|
| `DATABASE_URL` | ✅ | Neon connection string (`…?sslmode=require`). SSL is auto-enabled for non-local hosts |
| `JWT_SECRET` | ✅ | Long random string |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` / `ADMIN_EMAIL` | ✅ | Used by `npm run seed` |
| `CLIENT_URL` | ✅ | Comma-separated allowed origins, e.g. the Vercel URL (trailing `/` is ignored) |
| `R2_ACCOUNT_ID` · `R2_ACCESS_KEY_ID` · `R2_SECRET_ACCESS_KEY` · `R2_BUCKET` · `R2_PUBLIC_URL` | for uploads | Cloudflare R2 storage for images + résumé (see below) |
| `SMTP_HOST` `SMTP_PORT` `SMTP_USER` `SMTP_PASS` `CONTACT_RECEIVER_EMAIL` | optional | Email on new contact message |
| `PORT`, `NODE_ENV`, `JWT_EXPIRES_IN`, `DATABASE_SSL` | optional | |

### Client environment variables

| Variable | Notes |
|---|---|
| `VITE_API_BASE_URL` | Must end with `/api` |
| `VITE_USE_MOCK` | `true` = bundled mock data instead of the API (off by default) |

## Deployment

### 1. Database — Neon
Create a project in the region closest to your Render region → **Connect** → copy the connection string into `DATABASE_URL`. Tables are created automatically on first start.

### 2. Storage — Cloudflare R2
1. Cloudflare dashboard → **R2 Object Storage** → create a bucket.
2. Bucket → **Settings → Public access**: enable the `r2.dev` subdomain (quick start) or connect a custom domain (recommended for production). That URL is `R2_PUBLIC_URL`.
3. R2 overview → **Manage API tokens** → create a token with **Object Read & Write** on that bucket → copy the Access Key ID and Secret Access Key. The Account ID is shown on the R2 overview page.
4. Put the five `R2_*` variables in the server environment. Files are stored under `images/` and `resume/`.

### 3. Server — Render
Use **New → Blueprint** (reads [`render.yaml`](render.yaml)) or create a Web Service manually with **Root Directory** `server`, build `npm install`, start `npm start`, health check `/api/health`. Set the env vars above, then run `npm run seed` once from the Render Shell.

### 4. Client — Vercel
Import the repo, **Root Directory** `client`, framework Vite. Set `VITE_API_BASE_URL=https://<your-service>.onrender.com/api`. [`client/vercel.json`](client/vercel.json) rewrites every route to `index.html`, so `/admin` survives a refresh. Then put the Vercel URL into the server's `CLIENT_URL`.

### Cold starts
Free Render web services sleep after ~15 min idle (the first request takes 30–50 s) and Neon's free compute suspends after 5 min. Point a free uptime monitor (UptimeRobot, cron-job.org) at `/api/health` every 5 minutes to keep both awake.

## Security notes
- Passwords hashed with bcrypt; JWT-protected writes; helmet, CORS allow-list, rate limiting (global + contact form)
- `trust proxy` is enabled so rate limits apply per visitor behind Render's proxy
- Change the seeded admin password immediately in production

---

<div dir="rtl" align="right">

## ملخص بالعربي

موقع بورتفوليو شخصي كامل (واجهة + باك اند + لوحة تحكم). كل محتوى الموقع — النصوص، المشاريع، المهارات، الصور والسيرة الذاتية — بيتعدل من `/admin` بدون ما تلمس الكود.
**`client/`** على Vercel، **`server/`** على Render، وقاعدة البيانات PostgreSQL على Neon. الباك اند مقسوم لموديولات مستقلة (Modular Monolith)، والموقع كله بيتحمّل بطلب واحد لتسريع الظهور.

</div>
