"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "./LangProvider";
import { activePromo, promoKey, firstOrderDone, popupSeen, markPopupSeen, saveCoupon } from "@/lib/promo";
import { num } from "@/lib/products";

export default function PromoPopup() {
  const { t, lang } = useLang();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [PROMO, setPromo] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const p = activePromo();
    if (!p || popupSeen(p) || (p.firstOrderOnly && firstOrderDone())) return;
    setPromo(p);
    // let the splash + hero texts appear first
    const id = setTimeout(() => setOpen(true), 20000);
    return () => clearTimeout(id);
  }, []);

  if (!open || !PROMO) return null;
  const k = promoKey(PROMO);

  const close = () => {
    markPopupSeen(PROMO);
    setOpen(false);
  };
  const apply = () => {
    saveCoupon(PROMO.code);
    close();
    router.push("/shop");
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROMO.code);
    } catch {}
    saveCoupon(PROMO.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const until = PROMO.until && new Date(`${PROMO.until}T12:00:00`).toLocaleDateString({ fa: "fa-AF", en: "en-GB", ko: "ko-KR" }[lang], {
    day: "numeric",
    month: "long",
  });

  return (
    <div className="promo-back" onClick={close} role="dialog" aria-modal="true" aria-labelledby="promo-title">
      <div className={`promo-card ${k === "mom" ? "promo-mom" : ""}`} onClick={(e) => e.stopPropagation()}>
        <button className="promo-x" onClick={close} aria-label={t("promo.later")}>
          ×
        </button>
        <span className="promo-glow" aria-hidden="true" />
        <span className="kicker">{t(`${k}.kicker`)}</span>
        <div className="promo-big">
          <span>{num(PROMO.percent, lang)}</span>
          <small>{lang === "fa" ? "٪" : "%"}</small>
        </div>
        <h2 id="promo-title">{t(`${k}.title`)}</h2>
        <p className="promo-sub">{until ? t(`${k}.sub`, { date: until }) : t("promo.subOpen")}</p>
        <button className="promo-code" onClick={copy} dir="ltr">
          <span>{PROMO.code}</span>
          <em>{copied ? t("promo.copied") : t("promo.copy")}</em>
        </button>
        <button className="btn btn-ink btn-block" onClick={apply}>
          {t("promo.cta")}
        </button>
        <button className="promo-later" onClick={close}>
          {t("promo.later")}
        </button>
        <p className="promo-note">{t(`${k}.note`)}</p>
      </div>
    </div>
  );
}
