# SEEN

Create together. Get seen together.

Creatives sign up, drop work, critique each other and get seen.
Short copy. Phone first. Black, white, red eye.

## Pages
- `/` landing and public board
- `/spotlight` public Spotlight, no account needed to look
- `/signup` create a site account as Viewer or Creator
- `/login` log in
- `/dashboard` Creator: Spotlight, Drop, My Work, Profile.
  Viewer: Spotlight, Saved, Crafts, Profile

A site account is not SEEN membership. WhatsApp is for SEEN enquiries.
- `/admin` admin sign in, upload and moderation (separate from members)
- `/join` old link, sends to `/signup`

WhatsApp is a help and contact route only. Set `SEEN_WHATSAPP` to change it.

## Run
```bash
npm install
npm start
npm test
```

## Deploy (Vercel, free)
1. Import this repo in Vercel.
2. Add Neon Postgres from Vercel Storage (free). It sets `DATABASE_URL`.
3. Optional: set `SEEN_WHATSAPP` to change the contact number.
4. Deploy. Member tables are created automatically on first use.
5. Open `/admin` and set the admin password before sharing the link,
   if it has not been set already.

Uploads save in Postgres and show on the board at once.
Max file size 3.5MB. For big video, post a link.
No email verification or password reset email is wired up yet.

## SEEN membership
A site account is not SEEN membership. Creators and viewers apply from
their dashboard (craft, work links, socials, location or school, why,
weekly availability, rules). Admin reviews at `/admin`: Approve,
Waitlist or Reject with an optional note. Approved applicants are on
probation until they give 1 critique on someone else work and drop
1 piece of their own, then they become full SEEN members with a badge
and the member area (weekly rhythm, shared pages, member directory).
Admin can also generate single-use invite codes for founding fellows
(skips the queue, lands on probation) and set the members WhatsApp
group invite link, shown only to probation and full members.
