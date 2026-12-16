/**
 * Click + visitor tracker for elmotaheda-co.com (المتحدة للصيانة).
 * The same Worker code also runs for brand1me.com with its own KV namespace.
 *
 * Records are KV keys, so one event = one write, with no read-modify-write race:
 *
 *   e:<YYYY-MM-DD>:<HHMMSS>:<whatsapp|phone>:<url-encoded path>   one click
 *   v:<YYYY-MM-DD>:<HHMMSS>:<visitor id>:<url-encoded path>        one page view
 *
 * Dates and times are Cairo time. The visitor id is a random value the page keeps
 * in sessionStorage (per tab session, cleared when the tab closes). It is not a
 * cookie, not shared across sites, and not linked to any personal data.
 *
 * Routes
 *   POST /t            {p:"/path", t:"view"|"whatsapp"|"phone", u:"visitor id"}
 *   GET  /stats?key=K&days=30&page=/x   -> JSON numbers
 *   GET  /?key=K       -> small Arabic HTML view of the same numbers
 *   GET  /health       -> "ok"
 */

const TZ = "Africa/Cairo";
const MAX_PATH = 200;
const MAX_DAYS = 365;
const DEFAULT_DAYS = 30;
const MAX_LIST_PAGES = 10; // 10 x 1000 keys per prefix per request
const VISITOR_RE = /^[A-Za-z0-9_-]{6,40}$/;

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

/**
 * HHMMSSmmm in Cairo time: no colons, because ":" separates the key fields.
 * The milliseconds keep two events in the same second (a reload, a double click)
 * from collapsing into one KV key.
 */
function timeKey(date) {
  const hms = timeFmt
    .formatToParts(date)
    .filter((p) => p.type === "hour" || p.type === "minute" || p.type === "second")
    .map((p) => p.value)
    .join("");
  return hms + String(date.getMilliseconds()).padStart(3, "0");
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
  if (t === "view" || t === "pageview" || t === "page_view") return "view";
  return null;
}

function normalizeVisitor(raw) {
  const v = typeof raw === "string" ? raw.trim() : "";
  return VISITOR_RE.test(v) ? v : "anon";
}

function emptyBucket() {
  return { whatsapp: 0, phone: 0, clicks: 0, pageviews: 0, visitors: 0, _ids: null };
}

function addClick(map, key, type) {
  let b = map.get(key);
  if (!b) {
    b = emptyBucket();
    map.set(key, b);
  }
  b[type] += 1;
  b.clicks += 1;
}

function addView(map, key, visitor) {
  let b = map.get(key);
  if (!b) {
    b = emptyBucket();
    map.set(key, b);
  }
  b.pageviews += 1;
  if (!b._ids) b._ids = new Set();
  b._ids.add(visitor);
}

function finalize(b) {
  const out = {
    whatsapp: b.whatsapp,
    phone: b.phone,
    clicks: b.clicks,
    pageviews: b.pageviews,
    visitors: b._ids ? b._ids.size : 0,
  };
  return out;
}

async function record(env, type, path, visitor, now) {
  const day = dayFmt.format(now);
  const time = timeKey(now);
  const key =
    type === "view"
      ? `v:${day}:${time}:${visitor}:${encodeURIComponent(path)}`
      : `e:${day}:${time}:${type}:${encodeURIComponent(path)}`;
  await env.CLICKS.put(key, "");
  return key;
}

async function listKeys(env, prefix) {
  const names = [];
  let cursor;
  let pages = 0;
  do {
    const res = await env.CLICKS.list({ prefix, cursor });
    for (const entry of res.keys) names.push(entry.name);
    cursor = res.list_complete ? undefined : res.cursor;
    pages += 1;
  } while (cursor && pages < MAX_LIST_PAGES);
  return names;
}

function splitKey(name) {
  const parts = name.split(":");
  if (parts.length < 5) return null;
  const [prefix, day, time, field] = parts;
  let page;
  try {
    page = decodeURIComponent(parts.slice(4).join(":"));
  } catch {
    page = parts.slice(4).join(":");
  }
  return { prefix, day, time, field, page };
}

async function collect(env, days, pageFilter) {
  const now = new Date();
  const from = dayFmt.format(new Date(now.getTime() - (days - 1) * 86400000));
  const to = dayFmt.format(now);
  const inRange = (day) => day >= from && day <= to;

  const [clickKeys, viewKeys] = await Promise.all([
    listKeys(env, "e:"),
    listKeys(env, "v:"),
  ]);

  const byDay = new Map();
  const byPage = new Map();

  for (const name of clickKeys) {
    const rec = splitKey(name);
    if (!rec || !inRange(rec.day)) continue;
    if (rec.field !== "whatsapp" && rec.field !== "phone") continue;
    if (pageFilter && rec.page !== pageFilter) continue;
    addClick(byDay, rec.day, rec.field);
    addClick(byPage, rec.page, rec.field);
  }

  for (const name of viewKeys) {
    const rec = splitKey(name);
    if (!rec || !inRange(rec.day)) continue;
    if (pageFilter && rec.page !== pageFilter) continue;
    addView(byDay, rec.day, rec.field);
    addView(byPage, rec.page, rec.field);
  }

  const totals = emptyBucket();
  totals._ids = new Set();
  for (const b of byDay.values()) {
    totals.whatsapp += b.whatsapp;
    totals.phone += b.phone;
    totals.clicks += b.clicks;
    totals.pageviews += b.pageviews;
    for (const id of b._ids || []) totals._ids.add(id);
  }

  const daysOut = [...byDay.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([date, b]) => ({ date, ...finalize(b) }));

  const pagesOut = [...byPage.entries()]
    .sort((a, b) => b[1].pageviews - a[1].pageviews || b[1].clicks - a[1].clicks || (a[0] < b[0] ? -1 : 1))
    .map(([page, b]) => ({ page, ...finalize(b) }));

  const zero = { whatsapp: 0, phone: 0, clicks: 0, pageviews: 0, visitors: 0 };
  const dayOf = (d) => daysOut.find((x) => x.date === d) || { date: d, ...zero };

  return {
    generatedAt: now.toISOString(),
    timezone: TZ,
    range: { days, from, to },
    page: pageFilter || null,
    totals: finalize(totals),
    today: dayOf(to),
    yesterday: dayOf(dayFmt.format(new Date(now.getTime() - 86400000))),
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

function html(stats, title) {
  const head = (cols) =>
    `<thead><tr style="background:#eef3f5;text-align:right">${cols
      .map((h) => `<th style="padding:8px 10px;font-weight:600">${h}</th>`)
      .join("")}</tr></thead>`;
  const row = (cells) =>
    `<tr>${cells
      .map((c) => `<td style="padding:6px 10px;border-bottom:1px solid #e3e8ea">${esc(c)}</td>`)
      .join("")}</tr>`;
  const emptyRow = (n) =>
    `<tr><td colspan="${n}" style="padding:10px;color:#6b7a85">لا توجد بيانات في هذه الفترة</td></tr>`;

  const dayRows = stats.byDay.length
    ? stats.byDay
        .map((d) => row([d.date, d.pageviews, d.visitors, d.whatsapp, d.phone, d.clicks]))
        .join("")
    : emptyRow(6);

  const pageRows = stats.byPage.length
    ? stats.byPage
        .slice(0, 50)
        .map((p) => row([p.page, p.pageviews, p.visitors, p.whatsapp, p.phone, p.clicks]))
        .join("")
    : emptyRow(6);

  const card = (label, value, color) =>
    `<div style="background:#fff;border:1px solid #e3e8ea;border-radius:10px;padding:12px 16px;min-width:120px"><div style="font-size:12px;color:#5b6b76">${label}</div><div style="font-size:26px;font-weight:700${color ? `;color:${color}` : ""}">${value}</div></div>`;

  return `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${esc(title || "إحصائيات الموقع")}</title></head>
<body style="font-family:system-ui,'Segoe UI',Tahoma,sans-serif;background:#f7f9fa;color:#20303c;margin:0;padding:18px">
<h1 style="font-size:20px;margin:0 0 4px">زيارات الموقع وضغطات واتساب والاتصالات</h1>
<p style="margin:0 0 16px;color:#5b6b76;font-size:13px">آخر ${stats.range.days} يوم (${stats.range.from} إلى ${stats.range.to}) — توقيت القاهرة${stats.page ? ` — صفحة: ${esc(stats.page)}` : ""}</p>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px">
  ${card("زيارات الصفحات", stats.totals.pageviews, "#102B40")}
  ${card("زوار (جلسات)", stats.totals.visitors, "#6B46C1")}
  ${card("ضغطات واتساب", stats.totals.whatsapp, "#128C7E")}
  ${card("اتصالات", stats.totals.phone, "#087F9B")}
  ${card("النهارده: زيارات", stats.today.pageviews, "#102B40")}
</div>
<h2 style="font-size:16px;margin:0 0 8px">باليوم</h2>
<table style="border-collapse:collapse;background:#fff;border:1px solid #e3e8ea;border-radius:10px;overflow:hidden;font-size:14px;margin-bottom:20px;min-width:520px">
${head(["التاريخ", "زيارات", "زوار", "واتساب", "اتصال", "إجمالي الضغطات"])}
<tbody>${dayRows}</tbody></table>
<h2 style="font-size:16px;margin:0 0 8px">بالصفحة</h2>
<table style="border-collapse:collapse;background:#fff;border:1px solid #e3e8ea;border-radius:10px;overflow:hidden;font-size:14px;min-width:560px">
${head(["الصفحة", "زيارات", "زوار", "واتساب", "اتصال", "إجمالي الضغطات"])}
<tbody>${pageRows}</tbody></table>
<p style="color:#8494a0;font-size:12px;margin-top:18px">«زوار» = عدد الجلسات المختلفة (تاب واحد = زائر). مفيش كوكيز ولا تتبع شخصي. JSON: استبدل الصفحة دي بـ <code>/stats</code> مع نفس المفتاح.</p>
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
      const visitor = normalizeVisitor(body.u || body.visitor);
      await record(env, type, path, visitor, now);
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
        return new Response(html(stats, env.SITE_TITLE || "إحصائيات الموقع"), {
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
