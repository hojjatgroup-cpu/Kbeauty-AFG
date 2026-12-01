"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { formatPrice } from "@/lib/products";

const L = {
  fa: { eye: "پرفروش", more: "کشف کنید" },
  en: { eye: "BESTSELLER", more: "Discover" },
  ko: { eye: "베스트셀러", more: "자세히 보기" },
};

// Wide (Facebook-post shaped, 1200×630) product banners; random order, change by themselves.
export default function FeatureBanner({ products }) {
  const { lang } = useLang();
  const l = L[lang] || L.fa;
  const [list, setList] = useState(products);
  const [i, setI] = useState(0);
  const touch = useRef(null);

  useEffect(() => {
    const a = [...products];
    for (let k = a.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [a[k], a[j]] = [a[j], a[k]];
    }
    setList(a);
  }, [products]);

  useEffect(() => {
    if (list.length < 2) return;
    const id = setInterval(() => setI((x) => (x + 1) % list.length), 5000);
    return () => clearInterval(id);
  }, [list.length, i]);

  if (!list.length) return null;
  const p = list[i % list.length];
  const pick = (fa, en, ko) => (lang === "fa" ? fa : lang === "ko" ? ko || en || fa : en || fa);
  const go = (d) => setI((x) => (x + d + list.length) % list.length);

  return (
    <div
      className="fbn"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <Link href={`/product/${p.slug}`} className="fbn-card" key={p.slug}>
        <div className="fbn-img">
          <img src={p.image} alt={pick(p.name, p.name_en, p.name_ko)} width="400" height="400" />
        </div>
        <div className="fbn-text">
          <span className="fbn-eye">{l.eye} · {p.brand}</span>
          <h3>{pick(p.name, p.name_en, p.name_ko)}</h3>
          <p>{pick(p.short, p.short_en, p.short_ko)}</p>
          <div className="fbn-foot">
            <b>{formatPrice(p.price, lang)}</b>
            <span className="fbn-more">{l.more} ←</span>
          </div>
        </div>
      </Link>
      <div className="fbn-dots">
        {list.map((x, k) => (
          <button key={x.slug} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={x.brand} />
        ))}
      </div>
    </div>
  );
}
