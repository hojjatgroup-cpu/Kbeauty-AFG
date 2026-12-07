"use client";
import Link from "next/link";
import { useLang } from "./LangProvider";


const P = {
  oily: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
  dry: <><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" /></>,
  combination: <><circle cx="12" cy="12" r="8" /><path d="M12 4v16" /></>,
  sensitive: <path d="M12 21c-4-3-8-6-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5-4 8-8 11z" />,
};
const ICON = Object.fromEntries(
  Object.entries(P).map(([k, d]) => [k, <svg key={k} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">{d}</svg>])
);

// Shop by skin type: 4 compact tiles that open the shop filtered by skin
export default function SkinShop() {
  const { t, skins } = useLang();
  return (
    <div className="skin-shop">
      {Object.entries(skins).map(([key, label]) => (
        <Link key={key} href={`/shop?skin=${key}`} className="skin-chip">
          <span className="skin-ico" aria-hidden="true">{ICON[key]}</span>
          <strong>{t("skin.pick", { s: label })}</strong>
        </Link>
      ))}
    </div>
  );
}
