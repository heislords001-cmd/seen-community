# SEEN

Create together. Get seen together.

Public site with admin upload. Short copy. Phone first.

## Pages
- `/` home and showcase
- `/join` join form, sends to WhatsApp
- `/admin` admin sign in and upload

## Run
```bash
npm install
npm start
npm test
```

## Deploy (Vercel, free)
1. Import this repo in Vercel.
2. Add Neon Postgres from Vercel Storage (free). It sets `DATABASE_URL`.
3. Optional: set `SEEN_WHATSAPP` to change the join number.
4. Deploy, open `/admin` at once, set the admin password before sharing the link.

Uploads save in Postgres and show on the site at once.
Max file size 3.5MB. For big video, post a link.
