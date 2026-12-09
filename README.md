# NAPS admin dashboard

The website NAPS admins use to manage users, approve and upload resources, run events, review mentorship applications, moderate forums and read reports. It talks to the [naps-api](https://github.com/The-NAPS-Unilag/naps-api) backend.

**New to NAPS?** Start with [HANDOVER.md](HANDOVER.md): how to run all three parts, the settings they need, and how to put them online.

## Run it on your computer

Needs Node.js 18.18 or newer (22 recommended) and the API running.

```bash
npm install
cp .env.example .env
npm run dev
```

In `.env`, set:

| Setting | What it is |
|---|---|
| `VITE_API_URL` | The API address, ending in `/api`. Locally: `http://127.0.0.1:5001/api` |
| `VITE_API_KEY` | A key made in the API folder with `flask --app run create-api-key` |

Log in with an admin account made with `flask --app run create-admin` in the API folder.

## Other commands

- `npm run build` builds the production site into `dist/`.
- `npm run lint` checks the code for mistakes.
- `npm run preview` serves the built site locally.

## Deploying

Any static host works. `vercel.json` (Vercel) and `public/_redirects` (Netlify, Cloudflare Pages) make page refreshes work on inner pages. Set `VITE_API_URL` and `VITE_API_KEY` in the host's settings and redeploy after changing them. Full steps are in [HANDOVER.md](HANDOVER.md).
