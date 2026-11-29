"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "./LangProvider";
import { activePromo, promoKey, saveCoupon } from "@/lib/promo";

// Slim animated strip above the header: first-order discount, scrolling endlessly.
export default function PromoBar() {
  const { t } = useLang();
  const router = useRouter();
  const [PROMO, setPromo] = useState(null);

  useEffect(() => setPromo(activePromo()), []);
  if (!PROMO) return null;
  const k = promoKey(PROMO);

  const go = () => {
    saveCoupon(PROMO.code);
    router.push("/shop");
  };

  const item = (k) => (
    <span className="pbar-item" key={k}>
      <span className="pbar-spark" aria-hidden="true">✦</span>
      {t(k === "mom" ? "mom.bar" : "bar.text")}
      <b dir="ltr">{PROMO.code}</b>
    </span>
  );

  return (
    <button className={`pbar ${k === "mom" ? "pbar-mom" : ""}`} onClick={go} aria-label={t(k === "mom" ? "mom.bar" : "bar.text") + " " + PROMO.code}>
      <span className="pbar-track" aria-hidden="true">
        <span className="pbar-group">{[0, 1, 2, 3].map(item)}</span>
        <span className="pbar-group">{[4, 5, 6, 7].map(item)}</span>
      </span>
    </button>
  );
}
