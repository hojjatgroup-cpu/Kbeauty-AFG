import site from "../data/site.json";

export const PROMOS = site.promos || (site.promo ? [site.promo] : []);
const K_COUPON = "kbeauty-coupon";
const K_USED = "kbeauty-first-order-done";
const K_SEEN = "kbeauty-promo-seen";

const store = {
  get(k) {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch {}
  },
  del(k) {
    try {
      localStorage.removeItem(k);
    } catch {}
  },
};

export const cleanCode = (c) => String(c || "").replace(/\s+/g, "").toUpperCase();

// A promo is live from the start of "from" to the end of "until" (Kabul time); both optional
export function promoLive(p) {
  if (!p) return false;
  const now = Date.now();
  if (p.from && now < new Date(`${p.from}T00:00:00+04:30`).getTime()) return false;
  if (p.until && now > new Date(`${p.until}T23:59:59+04:30`).getTime()) return false;
  return true;
}
// the promo to advertise right now (the first live one in site.json)
export const activePromo = () => PROMOS.find((p) => !p.hidden && promoLive(p)) || null;
// text keys: "mom.*" for Mother's Day, "promo.*" for the first-order offer
export const promoKey = (p) => (p && p.id === "mother" ? "mom" : "promo");

export const firstOrderDone = () => store.get(K_USED) === "1";
export const markOrderDone = () => store.set(K_USED, "1");

export const savedCoupon = () => store.get(K_COUPON) || "";
export const saveCoupon = (c) => store.set(K_COUPON, cleanCode(c));
export const clearCoupon = () => store.del(K_COUPON);

export const popupSeen = (p) => store.get(K_SEEN + (p && p.id !== "first" ? "-" + p.id : "")) === "1";
export const markPopupSeen = (p) => store.set(K_SEEN + (p && p.id !== "first" ? "-" + p.id : ""), "1");

// Returns { ok, percent, reason }  reason: "invalid" | "expired" | "used"
export function checkCoupon(code) {
  const p = PROMOS.find((x) => cleanCode(code) === cleanCode(x.code));
  if (!p) return { ok: false, reason: "invalid" };
  if (!promoLive(p)) return { ok: false, reason: "expired" };
  if (p.firstOrderOnly && firstOrderDone()) return { ok: false, reason: "used" };
  return { ok: true, percent: p.percent, firstOrderOnly: !!p.firstOrderOnly };
}
