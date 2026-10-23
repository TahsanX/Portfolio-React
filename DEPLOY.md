# Deploying this portfolio

The site is a Vite + React single page. It deploys to **Vercel** and serves on
the custom domain **tahsan.tech** (registered at get.tech via the GitHub Student
pack). The contact form sends email through **Resend**.

Work top to bottom the first time. After that, deploys are automatic: push to
`main` and Vercel rebuilds in about a minute.

---

## 1. Import the project into Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import **`TahsanX/Portfolio-React`**.
3. Vercel auto-detects the framework as **Vite** — leave the build command
   (`npm run build`) and output directory (`dist`) as they are.
4. Before clicking **Deploy**, open **Environment Variables** and add the three
   below (do this now so the first build already has them).

### Environment variables

| Name | Value | What it does |
|---|---|---|
| `RESEND_API_KEY` | your key from [resend.com/api-keys](https://resend.com/api-keys) | lets the contact form send email |
| `CONTACT_TO_EMAIL` | `tahsanzahid17@gmail.com` | where messages are delivered |
| `VITE_SITE_URL` | `https://tahsan.tech` | absolute canonical / Open Graph URLs |

> `RESEND_API_KEY` is a secret. It only ever runs on the server
> (`api/contact.js`), never in the browser bundle. Do **not** prefix it with
> `VITE_` — that would expose it to visitors.

Click **Deploy**. You'll get a `*.vercel.app` URL. Open it and confirm the site
loads before touching the domain.

---

## 2. Point tahsan.tech at Vercel (nameserver method)

The domain currently uses get.tech's own nameservers and points nowhere. We hand
DNS to Vercel so it manages everything (records, SSL, the www redirect) in one
place.

1. In Vercel: **Project → Settings → Domains → Add**. Enter `tahsan.tech`.
   Add `www.tahsan.tech` too.
2. Vercel will show two nameservers, like:
   ```
   ns1.vercel-dns.com
   ns2.vercel-dns.com
   ```
   Use whatever Vercel actually displays — copy those exact values.
3. Log in to **get.tech** → your domain → **Nameservers** (sometimes under
   "Manage DNS" / "Advanced"). Choose **Custom nameservers**, remove the existing
   `*.orderbox-dns.com` entries, and paste Vercel's two nameservers.
4. Save. Propagation takes anywhere from a few minutes to a few hours.
5. Back in Vercel's Domains panel, wait for `tahsan.tech` to go green ("Valid
   Configuration"). SSL is issued automatically.
6. Set **`tahsan.tech`** as the primary domain so `www` redirects to it.

Once it's green, open `https://tahsan.tech` and test the contact form with a
real message.

### Turn off the old GitHub Pages site

The previous site still serves at `tahsanx.github.io/Portfolio-React`. In the
repo: **Settings → Pages → Source → None**. The `gh-pages` package and the
`predeploy` / `deploy` scripts in `package.json` are no longer used and can be
removed whenever convenient.

---

## 3. (Optional, later) Send mail from your own domain

Until you do this, the contact email arrives from `onboarding@resend.dev`.
Messages still reach your inbox — only the "from" address looks generic. To send
as `hello@tahsan.tech`:

1. Resend → **Domains → Add Domain** → `tahsan.tech`.
2. Resend shows DNS records (SPF/`TXT` + DKIM/`CNAME` + a return-path). Because
   Vercel now runs DNS, add those records in **Vercel → project → Settings →
   Domains → tahsan.tech → DNS Records** (not at get.tech).
3. Wait for Resend to mark the domain **Verified**.
4. In Vercel, add one more env var and redeploy:
   `CONTACT_FROM_EMAIL = Tahsan Zahid <hello@tahsan.tech>`

---

## Editing content later

All copy lives in [`src/data/profile.js`](src/data/profile.js) — projects,
research entries, skills, about facts, nav, links. Add a project by adding one
object to the `projects` array; the Research section fills in the same way (while
`research` is empty it shows an "in progress" row). Edit → commit → push to
`main`, and Vercel redeploys automatically.

## Running locally

Node 18+ required. The contact form works locally too — put the same secrets in
a **`.env.local`** file (gitignored) at the project root:

```
RESEND_API_KEY=...
CONTACT_TO_EMAIL=tahsanzahid17@gmail.com
```

```bash
npm install
npm run dev       # dev server, includes /api/contact
npm run build     # production build into dist/
npm run preview   # serve the built site, also with /api/contact
```
