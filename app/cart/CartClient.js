"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { useLang } from "@/components/LangProvider";
import ProductImage from "@/components/ProductImage";
import SectionTitle from "@/components/SectionTitle";
import ProvinceSelect from "@/components/ProvinceSelect";
import { getProduct, formatPrice, num } from "@/lib/products";
import { pf } from "@/lib/i18n";
import { MAX_QTY, deliveryOptions, orderText, orderTotals, totalText } from "@/lib/order";
import site from "@/data/site.json";
import { checkCoupon, savedCoupon, saveCoupon, clearCoupon, markOrderDone, cleanCode } from "@/lib/promo";

export default function CartClient() {
  const { items, setQty, remove, clear, loaded } = useCart();
  const { t, lang } = useLang();
  const [step, setStep] = useState("bag"); // bag -> checkout -> done
  const [form, setForm] = useState({ name: "", phone: "", province: "", address: "", email: "" });
  useEffect(() => {
    fetch("/api/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d || !d.user) return;
        const u = d.user;
        setForm((f) => ({
          name: f.name || u.name || "",
          phone: f.phone || u.phone || "",
          province: f.province || u.province || "",
          address: f.address || u.address || "",
          email: f.email || u.email || "",
        }));
      })
      .catch(() => {});
  }, []);
  const toLatin = (v) => String(v).replace(/[۰-۹]/g, (c) => "۰۱۲۳۴۵۶۷۸۹".indexOf(c)).replace(/[٠-٩]/g, (c) => "٠١٢٣٤٥٦٧٨٩".indexOf(c));
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [done, setDone] = useState(null); // { id }
  const [codeInput, setCodeInput] = useState("");
  const [coupon, setCoupon] = useState(null); // { code, percent }
  const [codeMsg, setCodeMsg] = useState("");
  const [failWhy, setFailWhy] = useState("");
  const [notice, setNotice] = useState(""); // why the shop refused the order

  // a code saved from the welcome popup is applied automatically
  useEffect(() => {
    const c = savedCoupon();
    if (!c) return;
    setCodeInput(c);
    const r = checkCoupon(c);
    if (r.ok) setCoupon({ code: cleanCode(c), percent: r.percent, first: r.firstOrderOnly });
  }, []);

  if (!loaded) return null;

  if (step === "done" && done) {
    return (
      <div className="cart">
        <div className="summary done-box">
          <div className="done-icon">✓</div>
          <h2>{t("cart.thanks")}</h2>
          <p className="muted">{t("cart.thanksSub")}</p>
          <p className="order-id">
            {t("cart.orderId")}: <strong dir="ltr">{done.id}</strong>
          </p>
          <a className="btn btn-line btn-block" href={`https://ig.me/m/${site.instagram}`} target="_blank" rel="noopener">
            {t("cart.followIg")}
          </a>
          <Link href="/shop" className="btn btn-ink btn-block" style={{ marginTop: 8 }}>
            {t("cart.more")}
          </Link>
        </div>
      </div>
    );
  }

  const rows = items.map((i) => ({ ...i, product: getProduct(i.slug) })).filter((r) => r.product);

  if (!rows.length) {
    return (
      <div className="empty">
        <SectionTitle center>{t("cart.title")}</SectionTitle>
        <p>{t("cart.empty")}</p>
        <Link href="/shop" className="btn btn-ink" style={{ marginTop: 16 }}>
          {t("cart.go")}
        </Link>
      </div>
    );
  }

  const count = rows.reduce((s, r) => s + r.qty, 0);

  const options = deliveryOptions(lang);
  const chosen = options.find((o) => o.value === form.province);
  const totals = orderTotals(rows, coupon ? coupon.percent : 0, chosen ? chosen.fee : 0);
  const { subtotal, discount, shipFee } = totals;
  const fmtTotal = totalText(totals, lang);

  const applyCode = () => {
    const r = checkCoupon(codeInput);
    if (r.ok) {
      setCoupon({ code: cleanCode(codeInput), percent: r.percent, first: r.firstOrderOnly });
      saveCoupon(codeInput);
      setCodeMsg("");
    } else {
      setCoupon(null);
      setCodeMsg(t({ invalid: "cart.couponInvalid", expired: "cart.couponExpired", used: "cart.couponUsed" }[r.reason]));
    }
  };
  const removeCode = () => {
    setCoupon(null);
    setCodeInput("");
    setCodeMsg("");
    clearCoupon();
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const missing = {
    name: !form.name.trim(),
    phone: toLatin(form.phone).replace(/\D/g, "").length < 7,
    province: !chosen,
    address: !form.address.trim(),
  };
  const valid = !Object.values(missing).some(Boolean);
  const err = (k) => (tried && missing[k] ? "field field-error" : "field");

  const submit = async () => {
    setTried(true);
    if (!valid || sending) return;
    setSending(true);
    setFailed(false);
    setNotice("");
    const email = form.email.trim();
    const text = orderText({ rows, totals, coupon, customer: { ...form, email, province: chosen.label }, lang });
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          lines: rows.map((r) => ({ slug: r.product.slug, qty: r.qty })),
          coupon: coupon ? coupon.code : "",
          expected_total: totals.total,
          name: form.name,
          phone: form.phone,
          province_key: form.province,
          address: form.address,
          email,
          language: lang,
        }),
      });
      const raw = await res.text().catch(() => "");
      let data = {};
      try { data = JSON.parse(raw); } catch {}
      if (data.reason === "coupon_used" || data.reason === "coupon") {
        setCoupon(null);
        clearCoupon();
        setCodeMsg(t(data.reason === "coupon" ? "cart.couponExpired" : "cart.couponUsedPhone"));
        return;
      }
      if (data.reason === "soldout") {
        const p = getProduct(data.slug);
        setNotice(t("cart.soldout", { name: p ? pf(p, "name", lang) : "" }));
        return;
      }
      if (data.reason === "changed" || data.reason === "limit") {
        setNotice(t(`cart.${data.reason}`));
        return;
      }
      if (!res.ok || String(data.success) !== "true")
        throw new Error(res.status + " " + (data.message || raw.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 160)));
      clear();
      if (coupon) clearCoupon();
      if (coupon && coupon.first) markOrderDone();
      setDone({ id: data.order_id });
      setStep("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setFailed(text);
      setFailWhy(String((e && e.message) || e).slice(0, 200));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="cart">
      <SectionTitle center>{step === "bag" ? t("cart.title") : t("cart.checkout")}</SectionTitle>

      <div className="steps-bar">
        <span className={step === "bag" ? "on" : ""}>
          {num(1, lang)}. {t("cart.step1")}
        </span>
        <span className={step === "checkout" ? "on" : ""}>
          {num(2, lang)}. {t("cart.step2")}
        </span>
      </div>

      {step === "bag" && (
        <>
          {rows.map((r) => (
            <div key={r.slug} className="cart-item">
              <Link href={`/product/${r.slug}`}>
                <ProductImage product={r.product} />
              </Link>
              <div>
                <div className="card-brand">{r.product.brand}</div>
                <div className="cart-name">{pf(r.product, "name", lang)}</div>
                <div className="muted small">{formatPrice(r.product.price, lang)}</div>
                <div className="cart-row">
                  <div className="qty">
                    <button onClick={() => setQty(r.slug, Math.min(MAX_QTY, r.qty + 1))} aria-label="+">
                      +
                    </button>
                    <span>{num(r.qty, lang)}</span>
                    <button onClick={() => setQty(r.slug, r.qty - 1)} aria-label="−">
                      −
                    </button>
                  </div>
                  <button className="remove" onClick={() => remove(r.slug)}>
                    {t("cart.remove")}
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="summary">
            <div className="sum-row">
              <span className="muted">{t("cart.items")}</span>
              <span>{num(count, lang)}</span>
            </div>
            <div className="sum-row">
              <span className="muted">{t("cart.subtotal")}</span>
              <span>{formatPrice(subtotal, lang)}</span>
            </div>
            <p className="hint" style={{ marginTop: 0, marginBottom: 14 }}>
              {t("cart.shipLater")}
            </p>
            <button className="btn btn-ink btn-block" onClick={() => setStep("checkout")}>
              {t("cart.continue")}
            </button>
            <Link href="/shop" className="btn btn-line btn-block" style={{ marginTop: 8 }}>
              {t("cart.more")}
            </Link>
          </div>
        </>
      )}

      {step === "checkout" && (
        <div className="summary">
          <label className={err("name")}>
            <span>{t("cart.name")} *</span>
            <input value={form.name} onChange={set("name")} autoComplete="name" />
          </label>
          <label className={err("phone")}>
            <span>{t("cart.phone")} *</span>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: toLatin(e.target.value) })}
              inputMode="tel"
              dir="ltr"
              autoComplete="tel"
              placeholder="07xx xxx xxx"
            />
          </label>
          <div className={err("province")}>
            <span>{t("cart.province")} *</span>
            <ProvinceSelect
              options={options}
              value={form.province}
              onChange={(v) => setForm({ ...form, province: v })}
              placeholder={t("cart.choose")}
              invalid={tried && missing.province}
            />
            {chosen && (
              <p className="hint" style={{ marginTop: 6 }}>
                {t("cart.deliveryTime")}: {t(chosen.time === "kabul" ? "ship.kabulTime" : "ship.provTime")}
              </p>
            )}
          </div>
          <label className={err("address")}>
            <span>{t("cart.address")} *</span>
            <textarea rows={3} value={form.address} onChange={set("address")} autoComplete="street-address" />
          </label>
          <label className="field">
            <span>
              {t("cart.email")} <em className="muted">({t("cart.optional")})</em>
            </span>
            <input type="email" value={form.email} onChange={set("email")} dir="ltr" autoComplete="email" />
          </label>

          <div className="field coupon-box">
            <span>{t("cart.coupon")}</span>
            {coupon ? (
              <div className="coupon-on">
                <span dir="ltr">{coupon.code}</span>
                <em>{t("cart.couponOk", { n: num(coupon.percent, lang) })}</em>
                <button type="button" onClick={removeCode}>
                  {t("cart.remove")}
                </button>
              </div>
            ) : (
              <div className="coupon-row">
                <input
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder={t("cart.couponPh")}
                  dir="ltr"
                  autoCapitalize="characters"
                />
                <button type="button" className="btn btn-line" onClick={applyCode}>
                  {t("cart.apply")}
                </button>
              </div>
            )}
            {codeMsg && <p className="form-error">{codeMsg}</p>}
          </div>

          <div className="totals">
            <div className="sum-row">
              <span className="muted">{t("cart.subtotal")}</span>
              <span>{formatPrice(subtotal, lang)}</span>
            </div>
            {coupon && (
              <div className="sum-row discount-row">
                <span>
                  {t("cart.discount")} ({num(coupon.percent, lang)}{lang === "fa" ? "٪" : "%"})
                </span>
                <span>−{formatPrice(discount, lang)}</span>
              </div>
            )}
            <div className="sum-row">
              <span className="muted">{t("cart.shipping")}</span>
              <span>{chosen ? formatPrice(shipFee, lang) : "—"}</span>
            </div>
            <div className="sum-row grand">
              <strong>{t("cart.total")}</strong>
              <strong>{fmtTotal}</strong>
            </div>
          </div>

          {tried && !valid && <p className="form-error">{t("cart.fill")}</p>}
          {notice && <p className="form-error" role="alert">{notice}</p>}

          <button className="btn btn-ink btn-block" onClick={submit} disabled={sending}>
            {sending ? t("cart.sending") : t("cart.order")}
          </button>
          <button className="btn btn-line btn-block" onClick={() => setStep("bag")}>
            {t("cart.back")}
          </button>

          {failed && (
            <div className="fail-box">
              <p className="form-error">{t("cart.failed")}</p>
              {failWhy && (
                <p className="muted" dir="ltr" style={{ fontSize: 11, wordBreak: "break-word" }}>
                  {failWhy}
                </p>
              )}
              <a
                className="btn btn-line btn-block"
                href={`https://ig.me/m/${site.instagram}`}
                target="_blank"
                rel="noopener"
                onClick={() => {
                  try {
                    navigator.clipboard.writeText(failed);
                  } catch (e) {}
                }}
              >
                {t("cart.orderIg")}
              </a>
              <textarea className="order-text" readOnly value={failed} onFocus={(e) => e.target.select()} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
