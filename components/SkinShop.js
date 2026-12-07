"use client";
import Link from "next/link";
import { useLang } from "./LangProvider";


const ICON = { oily: "💧", dry: "🌵", combination: "🌗", sensitive: "🌸" };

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
