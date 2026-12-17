# Mohamed Faik Alnazly — Portfolio (monorepo)

```
frontend/   React + Vite + MUI           → Vercel   (project name: mohamed-faik-alnazly)
backend/    Node + Express               → Render   (render.yaml blueprint)
database    PostgreSQL                   → Neon
```

## Local development
```bash
# 1) backend  (needs a local PostgreSQL)
cd backend && cp .env.example .env     # set DATABASE_URL, JWT_SECRET, ADMIN_PASSWORD
npm install && npm run seed && npm run dev      # http://localhost:5000/api/health

# 2) frontend
cd frontend && cp .env.example .env
npm install && npm run dev                      # http://localhost:5173
```

## Deploy

### Database → Neon
1. neon.tech → create a project. **Pick the region closest to your Render region** (e.g. Frankfurt ↔ Frankfurt) — every query crosses that link.
2. Dashboard → **Connect** → copy the connection string (the pooled `-pooler` one is fine). It already contains `sslmode=require`.

### Backend → Render
1. Render → **New → Blueprint** → pick this repo (reads `render.yaml`).
   Or manually: Web Service, **Root Directory = `backend`**, build `npm install`, start `npm start`.
2. Env vars: `DATABASE_URL` (the Neon string), `JWT_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `CLIENT_URL` (= your Vercel URL), `CLOUDINARY_*`.
3. Tables are created automatically on first start. Create the admin user once from the Render Shell: `npm run seed`.
4. Neon's free compute also auto-suspends after 5 min idle (first query ~0.5-1 s to wake) — the keep-awake ping below keeps it warm too.
5. **Keep it awake** (free web services sleep after 15 min → 30-50 s cold start): create a free UptimeRobot / cron-job.org monitor hitting `https://<service>.onrender.com/api/health` every 5 min.

### Frontend → Vercel
1. Import the repo, **Root Directory = `frontend`**, name the project `mohamed-faik-alnazly` (URLs can't contain spaces/capitals).
2. Env var: `VITE_API_BASE_URL = https://<service>.onrender.com/api`
3. `vercel.json` already rewrites all routes to `index.html` (so `/admin` works on refresh).

## Backend architecture — Modular Monolith
One deployable (one Render service, one Neon DB), split internally into self-contained modules:

```
backend/src/
├── app.js                     Express setup (security, CORS, rate-limit, error handling)
├── modules/                   ← one folder per feature
│   ├── index.js               module registry (the only place that lists all modules)
│   ├── auth/                  admin login, JWT, `protect` guard
│   ├── profile/   settings/   singleton documents
│   ├── skills/ projects/ experience/ education/ certificates/
│   ├── contact/   uploads/
│   └── portfolio/             read-only aggregate: GET /api/portfolio
│        each module: <name>.model.js · .service.js · .controller.js · .routes.js · index.js (PUBLIC interface)
├── shared/                    infrastructure with no business logic: config (db, cloudinary), middleware, utils
└── seed/
```

**Rules** (checked by `npm run check:boundaries` in `backend/`):
1. A module talks to another module **only through its `index.js`** (e.g. `portfolio` calls `projects.service.list()`; it never imports `projects.model`).
2. `shared` never imports from a feature module.
3. A module owns its tables; no cross-module joins — ask the owner's service instead.

**Add a module:** create `modules/<name>/` with an `index.js` exporting `{ mountPath, router, models }`, then add one line to `modules/index.js`.
If a module ever needs to be scaled or deployed separately, its `index.js` is already the seam to cut along.
