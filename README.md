# Japanese Medical Consultation (Kenko AI)

Next.js frontend for the Japanese medical consultation platform.

## Architecture

```
Browser (HTTPS)  →  Vercel /api/*  →  VPS backend (http://103.179.45.111:8000)
```

The browser never calls the VPS over plain HTTP directly (mixed content). Same-origin `/api/*` is proxied by `src/app/api/[...path]/route.ts`.

## Vercel environment

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_API_URL` | `/api` |
| `BACKEND_URL` | `http://103.179.45.111:8000` |

Also defined in `vercel.json`. Redeploy after changing env vars.

## Local development

```bash
npm install
cp .env.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:8000/api  (or http://103.179.45.111:8000/api)
npm run dev
```

Open http://localhost:3000

## Verify after deploy

```bash
curl -X POST https://YOUR_VERCEL_URL/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"x","password":"y"}'
```

Expect JSON from the backend (e.g. `401`), not an HTML 404 page.

## VPS backend CORS

On the VPS `.env`, include your Vercel URL:

```
CORS_ORIGINS=https://japanese-medical-consultation.vercel.app,http://localhost:3000,http://103.179.45.111:3000
FRONTEND_URL=https://japanese-medical-consultation.vercel.app
```
