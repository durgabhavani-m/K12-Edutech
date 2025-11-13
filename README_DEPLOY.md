# Deployment notes — Vercel (frontend) + backend

This repository is a monorepo containing a Next.js frontend in the `frontend/` folder and an Express backend in the `backend/` folder.

Files added to help Vercel build correctly:
- `.nvmrc` — pins Node to 18 for Vercel builds.
- `vercel.json` — instructs Vercel to build the Next app located at `frontend/package.json` and routes requests accordingly.

Quick steps to get the site live on Vercel
1. Make sure the repo is pushed to GitHub and connected to Vercel.
2. In the Vercel project settings set the Root Directory to `frontend` (Project → Settings → Git → Root Directory).
3. Ensure Node.js version is 18.x in Vercel (Project → Settings → General → Node.js Version) or rely on `.nvmrc` added to the repo.
4. Add environment variables under Project → Settings → Environment Variables:
   - `NEXT_PUBLIC_API_URL` — the public URL of your backend (if you host it separately).
   - Other API keys or build-time vars needed by the frontend.
5. Trigger a redeploy: push a commit or use the Vercel UI redeploy button.

Where to host the backend
- Backend is a long-running Express app (entry point `backend/server.js`) and needs:
  - `MONGODB_URI` (Mongo Atlas recommended)
  - `JWT_SECRET`, `SMTP_USER`, `SMTP_PASS`, etc.
- Recommended hosts: Render, Railway, Fly, Heroku. After deploying the backend, set `NEXT_PUBLIC_API_URL` in Vercel to the backend URL.

If you see the Vercel 404 page
1. Confirm Root Directory = `frontend` (most common cause).
2. Check the Vercel Deployment Build Logs and paste the last ~50 lines here for help.
3. Confirm Node version and build-time env vars.

Complete prompt (copy/paste)
If you need to ask a teammate or Vercel support, here's a ready message to copy:

```
Hi — I deployed a monorepo (GitHub repo: <your-repo>) to Vercel. The project name is `k12-edutech` and when I click Visit the deployment I get a Vercel 404 page.

Details:
- Repo contains `frontend/` (Next.js) and `backend/` (Express).
- I have set the project Root Directory to `frontend` in the Vercel project settings (please double-check).
- Vercel assigned deployment: <paste the deployment URL shown on your project page>.

Please check the latest deployment build logs and confirm whether Vercel is building from the `frontend` folder and using Node 18. If possible, tell me which files/folders Vercel used as the build context and why the Visit link returns the 404.

Thanks — please let me know any error messages you see in the build logs or if additional settings (vercel.json / Node version / environment variables) need updating.
```

---

If you'd like I can commit these files and show the exact git commands to push; I cannot push to your remote without your credentials but I can create the commit locally and show the commands to run.
