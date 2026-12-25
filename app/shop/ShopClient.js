"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";
import { useLang } from "@/components/LangProvider";
import brands from "@/data/brands.json";
import { getAllProducts, SKIN_TYPES, PRODUCT_TYPES, num, usedTypes, matchesSearch } from "@/lib/products";

function Select({ label, allLabel, options, value, onChange }) {
  return (
    <label className="select glass">
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>
        <option value="all">
          {label}: {allLabel}
        </option>
        {Object.entries(options).map(([key, text]) => (
          <option key={key} value={key}>
            {text}
          </option>
        ))}
      </select>
      <span className="select-arrow">⌄</span>
    </label>
  );
}

export function ShopHeading() {
  const { t } = useLang();
  return (
    <SectionTitle as="h1" center sub={t("shop.sub")}>
      {t("shop.title")}
    </SectionTitle>
  );
}

// The filters written in the address: /shop/?type=serum&brand=anua …
function readFilters(params) {
  const skin = params.get("skin"), type = params.get("type"), brand = params.get("brand");
  return {
    skin: SKIN_TYPES[skin] ? skin : "all",
    type: PRODUCT_TYPES[type] ? type : "all",
    brand: brands.some((x) => x.slug === brand) ? brand : "all",
    q: params.get("q") || "",
  };
}

const NO_FILTERS = { skin: "all", type: "all", brand: "all", q: "" };

export default function ShopClient() {
  const params = useSearchParams();
  // a new address (e.g. a category link in the menu) starts the list again with its filters
  return <ShopList key={params.toString()} initial={readFilters(params)} />;
}

// With no filters this is also what the static page contains, so search engines see every product.
export function ShopList({ initial = NO_FILTERS }) {
  const { t, lang, skins, types } = useLang();
  const [skin, setSkin] = useState(initial.skin);
  const [type, setType] = useState(initial.type);
  const [brand, setBrand] = useState(initial.brand);
  const [q, setQ] = useState(initial.q);

  const products = getAllProducts().filter(
    (p) =>
      (skin === "all" || p.skin.includes(skin)) &&
      (type === "all" || p.type === type) &&
      (brand === "all" || brands.find((x) => x.slug === brand).match.includes(p.brand)) &&
      matchesSearch(p, q)
  );

  return (
    <>
      <div className="filters">
        <label className="search glass">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search.placeholder")} />
        </label>
        <div className="filter-row">
          <Select label={t("shop.skin")} allLabel={t("shop.all")} options={skins} value={skin} onChange={setSkin} />
          <Select label={t("shop.type")} allLabel={t("shop.all")} options={usedTypes(types)} value={type} onChange={setType} />
          <Select
            label={t("shop.brand")}
            allLabel={t("shop.all")}
            options={Object.fromEntries(brands.map((b) => [b.slug, lang === "fa" ? b.name_fa : b.name]))}
            value={brand}
            onChange={setBrand}
          />
        </div>
      </div>

      <p className="count">
        {num(products.length, lang)} {t("shop.count")}
      </p>

      {products.length ? (
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty">{t("shop.empty")}</div>
      )}
    </>
  );
}
