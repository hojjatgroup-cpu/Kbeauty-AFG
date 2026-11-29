// Dates in Dari: Afghan solar month names (حمل، ثور، …) instead of the Iranian ones.
const DARI_MONTHS = ["حمل", "ثور", "جوزا", "سرطان", "اسد", "سنبله", "میزان", "عقرب", "قوس", "جدی", "دلو", "حوت"];
const toFa = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

function parts(date) {
  const f = new Intl.DateTimeFormat("en-US-u-ca-persian", { year: "numeric", month: "numeric", day: "numeric", timeZone: "Asia/Kabul" });
  const o = {};
  for (const p of f.formatToParts(new Date(date))) o[p.type] = p.value;
  return { y: parseInt(o.year, 10), m: parseInt(o.month, 10), d: parseInt(o.day, 10) };
}

// "۱۱ قوس" or, with year, "۱۱ قوس ۱۴۰۵"
export function dariDate(date, { year = false } = {}) {
  const { y, m, d } = parts(date);
  return `${toFa(d)} ${DARI_MONTHS[m - 1]}${year ? " " + toFa(y) : ""}`;
}

export function dariDateTime(date) {
  const t = new Date(date).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kabul" });
  return `${dariDate(date, { year: true })} · ${toFa(t)}`;
}

// date in the site language: Dari months for fa, normal for en/ko
export function siteDate(date, lang, opts = {}) {
  if (lang === "fa") return dariDate(date, opts);
  return new Date(date).toLocaleDateString(lang === "ko" ? "ko-KR" : "en-GB", { day: "numeric", month: "long", ...(opts.year ? { year: "numeric" } : {}) });
}
