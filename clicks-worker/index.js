/**
 * Click tracker for elmotaheda-co.com (المتحدة للصيانة).
 *
 * Every click on a WhatsApp button or a phone link on the site is stored as one
 * record in Cloudflare KV, keyed by Cairo date + time + type + page:
 *
 *   e:<YYYY-MM-DD>:<HH:MM:SS>:<whatsapp|phone>:<url-encoded path>
 *
 * The value is empty: the key itself carries the whole record, so recording a
 * click is a single write with no read-modify-write race.
 *
 * Routes
 *   POST /t                     {p:"/path", t:"whatsapp"|"phone"} -> records one click
 *   GET  /stats?key=K&days=30&page=/x  -> JSON numbers (total, per day, per page)
 *   GET  /?key=K                -> small Arabic HTML view of the same numbers
 *   GET  /health                -> "ok"
 *
 * No cookies, no client identifiers, no third-party service.
 */

const TZ = "Africa/Cairo";
const MAX_PATH = 200;
const MAX_DAYS = 365;
const DEFAULT_DAYS = 30;
const LIST_PAGES_PER_DAY = 10; // safety cap: 10 x 1000 keys per day

const dayFmt = new Intl.DateTimeFormat("en-CA", {
  timeZone: TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const timeFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: TZ,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

/** HHMMSS in Cairo time: no colons, because ":" separates the key fields. */
function timeKey(date) {
  return timeFmt
    .formatToParts(date)
    .filter((p) => p.type === "hour" || p.type === "minute" || p.type === "second")
    .map((p) => p.value)
    .join("");
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

function normalizePath(raw) {
  let p = typeof raw === "string" ? raw.trim() : "";
  if (!p) return "/";
  p = p.split("?")[0].split("#")[0];
  p = p.replace(/[\u0000-\u001f\u007f]/g, "");
  if (!p.startsWith("/")) p = "/" + p;
  if (p.length > MAX_PATH) p = p.slice(0, MAX_PATH);
  // Canonical form: no trailing slash (except the root), so a page filter and
  // the stored record always compare equal.
  p = p.replace(/\/+$/, "");
  return p || "/";
}

function normalizeType(raw) {
  const t = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (t === "whatsapp" || t === "wa") return "whatsapp";
  if (t === "phone" || t === "tel" || t === "call") return "phone";
  return null;
}

function emptyBucket() {
  return { whatsapp: 0, phone: 0 };
}

function addTo(map, key, type) {
  let b = map.get(key);
  if (!b) {
    b = emptyBucket();
    map.set(key, b);
  }
  b[type] += 1;
}

function bucketTotal(b) {
  return b.whatsapp + b.phone;
}

async function record(env, type, path, now) {
  const key = `e:${dayFmt.format(now)}:${timeKey(now)}:${type}:${encodeURIComponent(path)}`;
  await env.CLICKS.put(key, "");
  return key;
}

async function collect(env, days, pageFilter) {
  const byDay = new Map();
  const byPage = new Map();
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const day = dayFmt.format(new Date(now.getTime() - i * 86400000));
    let cursor;
    let pages = 0;
    do {
      const res = await env.CLICKS.list({ prefix: `e:${day}:`, cursor });
      for (const entry of res.keys) {
        const parts = entry.name.split(":");
        // ["e", day, time, type, encodedPath]
        if (parts.length < 5) continue;
        const type = parts[3];
        if (type !== "whatsapp" && type !== "phone") continue;
        let page;
        try {
          page = decodeURIComponent(parts.slice(4).join(":"));
        } catch {
          page = parts.slice(4).join(":");
        }
        if (pageFilter && page !== pageFilter) continue;
        addTo(byDay, day, type);
        addTo(byPage, page, type);
      }
      cursor = res.list_complete ? undefined : res.cursor;
      pages += 1;
    } while (cursor && pages < LIST_PAGES_PER_DAY);
  }

  const totals = emptyBucket();
  for (const b of byDay.values()) {
    totals.whatsapp += b.whatsapp;
    totals.phone += b.phone;
  }

  const daysOut = [...byDay.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([date, b]) => ({
      date,
      whatsapp: b.whatsapp,
      phone: b.phone,
      all: bucketTotal(b),
    }));

  const pagesOut = [...byPage.entries()]
    .sort((a, b) => bucketTotal(b[1]) - bucketTotal(a[1]) || (a[0] < b[0] ? -1 : 1))
    .map(([page, b]) => ({
      page,
      whatsapp: b.whatsapp,
      phone: b.phone,
      all: bucketTotal(b),
    }));

  const today = dayFmt.format(now);
  const yesterday = dayFmt.format(new Date(now.getTime() - 86400000));
  const dayOf = (d) => daysOut.find((x) => x.date === d) || { date: d, whatsapp: 0, phone: 0, all: 0 };

  return {
    generatedAt: now.toISOString(),
    timezone: TZ,
    range: {
      days,
      from: dayFmt.format(new Date(now.getTime() - (days - 1) * 86400000)),
      to: today,
    },
    page: pageFilter || null,
    totals: { ...totals, all: bucketTotal(totals) },
    today: dayOf(today),
    yesterday: dayOf(yesterday),
    byDay: daysOut,
    byPage: pagesOut,
  };
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function html(stats) {
  const row = (cells, bold = false) =>
    `<tr${bold ? ' style="font-weight:700;background:#f0f4f6"' : ""}>${cells
      .map((c) => `<td style="padding:6px 10px;border-bottom:1px solid #e3e8ea">${esc(c)}</td>`)
      .join("")}</tr>`;

  const dayRows = stats.byDay.length
    ? stats.byDay.map((d) => row([d.date, d.whatsapp, d.phone, d.all])).join("")
    : `<tr><td colspan="4" style="padding:10px;color:#6b7a85">لا توجد ضغطات في هذه الفترة</td></tr>`;

  const pageRows = stats.byPage.length
    ? stats.byPage.slice(0, 50).map((p) => row([p.page, p.whatsapp, p.phone, p.all])).join("")
    : `<tr><td colspan="4" style="padding:10px;color:#6b7a85">لا توجد ضغطات في هذه الفترة</td></tr>`;

  return `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>ضغطات الموقع - المتحدة للصيانة</title></head>
<body style="font-family:system-ui,'Segoe UI',Tahoma,sans-serif;background:#f7f9fa;color:#20303c;margin:0;padding:18px">
<h1 style="font-size:20px;margin:0 0 4px">ضغطات واتساب والاتصالات</h1>
<p style="margin:0 0 16px;color:#5b6b76;font-size:13px">elmotaheda-co.com — آخر ${stats.range.days} يوم (${stats.range.from} إلى ${stats.range.to}) — توقيت القاهرة</p>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px">
  <div style="background:#fff;border:1px solid #e3e8ea;border-radius:10px;padding:12px 16px;min-width:130px"><div style="font-size:12px;color:#5b6b76">ضغطات واتساب</div><div style="font-size:26px;font-weight:700;color:#128C7E">${stats.totals.whatsapp}</div></div>
  <div style="background:#fff;border:1px solid #e3e8ea;border-radius:10px;padding:12px 16px;min-width:130px"><div style="font-size:12px;color:#5b6b76">اتصالات</div><div style="font-size:26px;font-weight:700;color:#087F9B">${stats.totals.phone}</div></div>
  <div style="background:#fff;border:1px solid #e3e8ea;border-radius:10px;padding:12px 16px;min-width:130px"><div style="font-size:12px;color:#5b6b76">الإجمالي</div><div style="font-size:26px;font-weight:700">${stats.totals.all}</div></div>
  <div style="background:#fff;border:1px solid #e3e8ea;border-radius:10px;padding:12px 16px;min-width:130px"><div style="font-size:12px;color:#5b6b76">النهارده</div><div style="font-size:26px;font-weight:700">${stats.today.all}</div></div>
</div>
<h2 style="font-size:16px;margin:0 0 8px">باليوم</h2>
<table style="border-collapse:collapse;background:#fff;border:1px solid #e3e8ea;border-radius:10px;overflow:hidden;font-size:14px;margin-bottom:20px;min-width:340px">
<thead><tr style="background:#eef3f5;text-align:right">${["التاريخ", "واتساب", "اتصال", "الإجمالي"]
    .map((h) => `<th style="padding:8px 10px;font-weight:600">${h}</th>`)
    .join("")}</tr></thead>
<tbody>${dayRows}</tbody></table>
<h2 style="font-size:16px;margin:0 0 8px">بالصفحة</h2>
<table style="border-collapse:collapse;background:#fff;border:1px solid #e3e8ea;border-radius:10px;overflow:hidden;font-size:14px;min-width:420px">
<thead><tr style="background:#eef3f5;text-align:right">${["الصفحة", "واتساب", "اتصال", "الإجمالي"]
    .map((h) => `<th style="padding:8px 10px;font-weight:600">${h}</th>`)
    .join("")}</tr></thead>
<tbody>${pageRows}</tbody></table>
<p style="color:#8494a0;font-size:12px;margin-top:18px">JSON: أضف <code>/stats</code> بدل الصفحة دي مع نفس المفتاح.</p>
</body></html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const now = new Date();

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS });
    }

    if (url.pathname === "/health") {
      return new Response("ok", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }

    if (url.pathname === "/t") {
      if (request.method !== "POST") {
        return new Response("method not allowed", { status: 405, headers: CORS });
      }
      let body = {};
      try {
        const text = await request.text();
        body = JSON.parse(text || "{}");
      } catch {
        return new Response("bad request", { status: 400, headers: CORS });
      }
      const type = normalizeType(body.t || body.type);
      if (!type) return new Response("bad type", { status: 400, headers: CORS });
      const path = normalizePath(body.p || body.page);
      await record(env, type, path, now);
      return new Response(null, { status: 204, headers: CORS });
    }

    if (url.pathname === "/stats" || url.pathname === "/") {
      const key = url.searchParams.get("key") || "";
      if (!env.STATS_KEY || key !== env.STATS_KEY) {
        return new Response("not found", { status: 404 });
      }
      let days = parseInt(url.searchParams.get("days") || String(DEFAULT_DAYS), 10);
      if (!Number.isFinite(days) || days < 1) days = DEFAULT_DAYS;
      if (days > MAX_DAYS) days = MAX_DAYS;
      const pageParam = url.searchParams.get("page");
      const pageFilter = pageParam ? normalizePath(pageParam) : null;
      const stats = await collect(env, days, pageFilter);
      if (url.pathname === "/") {
        return new Response(html(stats), {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Robots-Tag": "noindex, nofollow",
          },
        });
      }
      return new Response(JSON.stringify(stats, null, 2), {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    return new Response("not found", { status: 404 });
  },
};
