"use client";

import { useEffect, useRef, useState } from "react";
import reviews from "@/data/reviews.json";
import { useLang } from "./LangProvider";

const L = {
  fa: { real: "✓ خرید واقعی", see: "دیدن پیام اصلی ←", from: "از پیام‌های واقعی مشتری‌ها", tap: "با زدن هر عکس، اسکرین‌شات کامل پیام باز می‌شود", close: "بستن" },
  en: { real: "✓ Real order", see: "See the original message →", from: "From real customer messages", tap: "Tap a photo to see the full message", close: "Close" },
  ko: { real: "✓ 실제 구매", see: "원본 메시지 보기 →", from: "실제 고객 메시지", tap: "사진을 누르면 전체 메시지를 볼 수 있어요", close: "닫기" },
};

// Customer quotes as large text on white cards (from the real messages), with the original screenshots one tap away.
export default function Reviews({ title, kicker, every = 5000 }) {
  const { t, lang } = useLang();
  const l = L[lang] || L.fa;
  const N = reviews.length;
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(null);
  const last = useRef(Date.now());
  const touch = useRef(null);
  const rtl = lang === "fa";

  const go = (d) => {
    last.current = Date.now();
    setI((x) => (x + d + N) % N);
  };

  useEffect(() => {
    const id = setInterval(() => {
      if (open == null && Date.now() - last.current >= every - 50) {
        last.current = Date.now();
        setI((x) => (x + 1) % N);
      }
    }, 500);
    return () => clearInterval(id);
  }, [N, every, open]);

  const r = reviews[i];
  return (
    <section className="rq">
      <span className="rq-eye">{kicker}</span>
      <h2 className="rq-title">{title}</h2>
      <div className="rq-stars" aria-hidden="true">
        ★★★★★<span>{l.from}</span>
      </div>

      <div
        className="rq-stage"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current == null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          touch.current = null;
          if (Math.abs(dx) > 35) go((dx < 0 ? 1 : -1) * (rtl ? -1 : 1));
        }}
      >
        <figure className="rq-card" key={r.id}>
          <span className="rq-mark" aria-hidden="true">”</span>
          <blockquote>{r[lang] || r.en || r.fa}</blockquote>
          <figcaption className="rq-who">
            <button className="rq-ava" onClick={() => setOpen(i)} aria-label={l.see}>
              <img src={r.photo} alt="" loading="lazy" />
            </button>
            <span>
              <b>{t(r.source === "whatsapp" ? "rev.whatsapp" : "rev.instagram")}</b>
            </span>
            <em className="rq-badge">{l.real}</em>
          </figcaption>
          <button className="rq-see" onClick={() => setOpen(i)}>
            {l.see}
          </button>
        </figure>
      </div>

      <div className="rq-dots">
        {reviews.map((x, k) => (
          <button key={x.id} className={k === i ? "on" : ""} onClick={() => go(k - i)} aria-label={String(k + 1)} />
        ))}
      </div>
      <div className="rq-thumbs">
        {reviews.map((x, k) => (
          <button key={x.id} className={k === i ? "on" : ""} onClick={() => setOpen(k)} aria-label={l.see}>
            <img src={x.photo} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <p className="rq-note">{l.tap}</p>

      {open != null && (
        <div className="rq-modal" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <img src={reviews[open].photo} alt={reviews[open][lang] || reviews[open].en} />
          <button className="rq-close">{l.close} ✕</button>
        </div>
      )}
    </section>
  );
}
