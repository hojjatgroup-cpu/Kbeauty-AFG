"use client";
import { useState } from "react";
import { useLang } from "./LangProvider";

const L = {
  fa: { title: "اشتراک‌گذاری", copy: "کپی لینک", copied: "کپی شد ✓", more: "بیشتر" },
  en: { title: "Share", copy: "Copy link", copied: "Copied ✓", more: "More" },
  ko: { title: "공유하기", copy: "링크 복사", copied: "복사됨 ✓", more: "더보기" },
};

const I = {
  link: <><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></>,
  wa: <path d="M20 11.6A8.4 8.4 0 0 1 7.6 19L4 20l1-3.5A8.4 8.4 0 1 1 20 11.6Z M9 8.5c0 3 2.5 6 6 6.5l1.2-1.3-1.8-.9-.8.8c-1-.4-2-1.4-2.4-2.4l.8-.8-.9-1.8L9 8.5Z" />,
  tg: <path d="M21 4 3 11l6 2 2 6 3-4 5 4 2-15Z M9 13l9-6-7 8" />,
  fb: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8Z" />,
  more: <><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" /></>,
};

// Copy link + share to WhatsApp, Telegram, Facebook; "More" opens the phone's own share sheet (Instagram, etc.)
export default function ShareButtons({ title }) {
  const { lang } = useLang();
  const l = L[lang] || L.fa;
  const [copied, setCopied] = useState(false);
  const url = () => (typeof window !== "undefined" ? window.location.href.split("#")[0] : "");
  const text = () => `${title} — K Beauty AFG`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
    } catch {
      const t = document.createElement("textarea");
      t.value = url();
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const open = (href) => window.open(href, "_blank", "noopener");
  const native = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: text(), url: url() });
      } catch {}
    } else copy();
  };

  const items = [
    ["link", copied ? l.copied : l.copy, copy],
    ["wa", "WhatsApp", () => open(`https://wa.me/?text=${encodeURIComponent(text() + "\n" + url())}`)],
    ["tg", "Telegram", () => open(`https://t.me/share/url?url=${encodeURIComponent(url())}&text=${encodeURIComponent(text())}`)],
    ["fb", "Facebook", () => open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url())}`)],
    ["more", l.more, native],
  ];

  return (
    <div className="share">
      <span className="share-title">{l.title}</span>
      <div className="share-row">
        {items.map(([k, label, fn]) => (
          <button key={k} type="button" className={`share-btn s-${k}`} onClick={fn} aria-label={label}>
            <span className="share-ic">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{I[k]}</svg>
            </span>
            <small>{label}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
