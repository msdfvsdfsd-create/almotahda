# Click tracker (WhatsApp buttons + phone links)

Records every click on a WhatsApp button or a phone link on elmotaheda-co.com,
and reports the numbers per day and per page.

Free: Cloudflare Workers free plan (100,000 requests/day) + Workers KV free plan
(100,000 reads, 1,000 writes/day). No cookies, no visitor storage, no third-party
analytics service.

## How it works

- `index.js` is the Worker.
- `POST /t` with `{"p":"/page","t":"whatsapp"|"phone"}` stores one record.
  The record is the KV key itself, so one click = one write, with no
  read-modify-write race:
  `e:<Cairo date>:<HHMMSS>:<whatsapp|phone>:<url-encoded path>`
- `GET /stats?key=STATS_KEY&days=30` returns JSON: totals, per day, per page.
  Add `&page=/services/ac-repair` for a single page.
- `GET /?key=STATS_KEY` returns the same numbers as a small Arabic HTML page.
- `STATS_KEY` is a Worker secret, never stored in this repo.

## Deploy

```bash
cd clicks-worker
export CLOUDFLARE_API_TOKEN=...        # token with Workers Scripts:Edit + KV edit
export CLOUDFLARE_ACCOUNT_ID=...       # msdfvsdfsd account
npx wrangler secret put STATS_KEY      # once, or when rotating the key
npx wrangler deploy
```

`wrangler.toml` holds the KV namespace id (`CLICKS` binding) and the worker name;
the deployed URL is `https://almotahda-clicks.msdfvsdfsd.workers.dev`.

## Site side

`src/components/ClickTracker.tsx` is mounted once in `src/app/layout.tsx`. It
listens for clicks on `wa.me` / `api.whatsapp.com` / `tel:` links and sends one
`navigator.sendBeacon` per click. It never blocks the click, and it does not
change the design or the content of any page. The endpoint can be overridden with
`NEXT_PUBLIC_CLICKS_URL` at build time.
