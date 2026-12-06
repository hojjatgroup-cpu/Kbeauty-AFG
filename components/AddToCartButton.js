"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import { useLang } from "./LangProvider";

export default function AddToCartButton({ slug, soldOut = false }) {
  const { add } = useCart();
  const { t } = useLang();
  const [done, setDone] = useState(false);

  if (soldOut) {
    return (
      <button className="btn btn-ink btn-block" disabled style={{ opacity: 0.5, cursor: "not-allowed" }}>
        {t("p.soldout")}
      </button>
    );
  }

  return (
    <button
      className="btn btn-ink btn-block"
      onClick={() => {
        add(slug);
        setDone(true);
        setTimeout(() => setDone(false), 1600);
      }}
    >
      {done ? t("p.added") : t("p.add")}
    </button>
  );
}
