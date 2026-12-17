# Security

## Where is the token kept?

The token is kept in two places:

- in the Redux store (in memory)
- in `sessionStorage`, so the user stays logged in after a page refresh (F5)

It is removed when the user logs out or closes the tab.

## What are the risks?

Any script on the page can read `sessionStorage`. If an attacker runs a script on our page (an XSS attack), they can steal the token and act as the user.

## What should change in production?

- **HTTPS:** without it, the password and the token travel in clear text.
- **HttpOnly cookie:** the server should set the token in a cookie that JavaScript cannot read.
- **Short token life:** the token should expire after a short time.
- **Strict CORS:** the server should allow only one origin, never `*`.


# Build and deployment

## Commands

```
npm install          # install dependencies
npm run dev          # development (API proxied to http://localhost:3001)
npm run lint         # check the code
npm run build        # production build in dist/
npm run preview      # serve the build on http://localhost:4173
docker compose up --build   # app + test API on http://localhost:8080
```

The test API is started separately in development: `node serveur.js donnees-signalements-1500.json` (folder `serveur`).

## Environment variables

| Variable | Role |
|---|---|
| `VITE_API_URL` | API address. Empty = same domain (`/api` is proxied by Vite or nginx). Set in `.env` (dev, see `.env.example`) and `.env.production`. Read at build time: rebuild after changing it. |

## Security practices applied

- **Security headers** in `nginx.conf`: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`.
- **No secret in the front or in the image**: `.env` is ignored by Git and Docker; `VITE_` variables are public.
- **Reproducible builds**: `package-lock.json` is committed and `npm ci` is used (Docker and CI).
- **Same-domain API through a reverse proxy**: no open CORS in production.
- The `api` service in `docker-compose.yml` is a test server, not a production API.
