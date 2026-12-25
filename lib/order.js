// Order maths and text, shared by the cart page and the order API (functions/api/order.js).
// Imports are relative because Cloudflare bundles the API outside Next.js.
import provinces from "../data/provinces.json";
import shipping from "../data/shipping.json";
import { formatPrice, hasPrice, num } from "./products";
import { pf, translate } from "./i18n";

export const MAX_QTY = 99;

// Delivery options: two Kabul zones, then the other provinces
export function deliveryOptions(lang) {
  const provFee = shipping.zones.find((z) => z.id === "province").fee;
  return [
    ...shipping.zones
      .filter((z) => z.id !== "province")
      .map((z) => ({ value: z.id, label: z[lang] || z.en, note: formatPrice(z.fee, lang), fee: z.fee, time: z.time })),
    ...provinces
      .filter((p) => p.en !== "Kabul")
      .map((p) => ({ value: p.en, label: p[lang] || p.en, note: formatPrice(provFee, lang), fee: provFee, time: "province" })),
  ];
}

// rows: [{ product, qty }]. The discount is on products only, not delivery.
export function orderTotals(rows, percent = 0, shipFee = 0) {
  const subtotal = rows.reduce((s, r) => s + (Number(r.product.price) || 0) * r.qty, 0);
  const discount = Math.round((subtotal * percent) / 100);
  return { subtotal, discount, shipFee, total: subtotal - discount + shipFee, allPriced: rows.every((r) => hasPrice(r.product.price)) };
}

export const totalText = (totals, lang) => (totals.allPriced ? formatPrice(totals.total, lang) : translate(lang, "cart.totalLater"));

export const itemLines = (rows, lang) =>
  rows.map(
    (r, i) =>
      `${num(i + 1, lang)}. ${pf(r.product, "name", lang)} (${pf(r.product, "size", lang)}) × ${num(r.qty, lang)} — ${formatPrice(
        Number(r.product.price) * r.qty,
        lang
      )}`
  );

// Plain-text order. customer: { name, phone, province, address, email }; coupon: { code, percent } or null
export function orderText({ id, rows, totals, coupon, customer, lang }) {
  const t = (k) => translate(lang, k);
  return [
    id ? `${t("cart.orderId")}: ${id}` : "",
    "",
    ...itemLines(rows, lang),
    "",
    `${t("cart.subtotal")}: ${formatPrice(totals.subtotal, lang)}`,
    coupon ? `${t("cart.discount")} (${coupon.code} — ${coupon.percent}%): −${formatPrice(totals.discount, lang)}` : "",
    `${t("cart.shipping")}: ${formatPrice(totals.shipFee, lang)}`,
    `${t("cart.total")}: ${totalText(totals, lang)}`,
    "",
    `${t("cart.name")}: ${customer.name}`,
    `${t("cart.phone")}: ${customer.phone}`,
    `${t("cart.province")}: ${customer.province}`,
    `${t("cart.address")}: ${customer.address}`,
    customer.email ? `${t("cart.email")}: ${customer.email}` : "",
  ]
    .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
    .join("\n")
    .trim();
}
