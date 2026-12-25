"use client";

import Link from "next/link";
import ProductCard from "./ProductCard";
import SectionTitle from "./SectionTitle";
import { useLang } from "./LangProvider";
import { num } from "@/lib/products";
import {
  CATEGORY_TEXT, brandHeading, brandPages, brandText, categoryPages, getBrand, productsOfBrand, productsOfType,
} from "@/lib/collections";

const X = {
  fa: { cats: "دسته‌بندی‌ها", brands: "برندها", all: "همهٔ محصولات و فیلترها" },
  en: { cats: "Categories", brands: "Brands", all: "All products and filters" },
  ko: { cats: "카테고리", brands: "브랜드", all: "전체 상품 및 필터" },
};

// One category (type) or one brand (brand) with its text, products and links to the other pages
export default function CollectionView({ type, brand: brandSlug }) {
  const { t, lang, types } = useLang();
  const x = X[lang] || X.fa;
  const brand = brandSlug && getBrand(brandSlug);
  const text = brand ? { h: brandHeading(brand, lang), p: brandText(brand, lang) } : CATEGORY_TEXT[type][lang] || CATEGORY_TEXT[type].fa;
  const products = brand ? productsOfBrand(brand) : productsOfType(type);

  return (
    <div className="container page">
      <div className="breadcrumb">
        <Link href="/">{t("p.home")}</Link> / <Link href={brand ? "/brands/" : "/categories/"}>{brand ? x.brands : x.cats}</Link> /{" "}
        {brand ? brand.name : types[type]}
      </div>
      <SectionTitle as="h1" center>{text.h}</SectionTitle>
      <div className="collection-text">
        {text.p.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <p className="count">
        {num(products.length, lang)} {t("shop.count")}
      </p>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
      <nav className="collection-links" aria-label={x.cats}>
        {categoryPages().filter((k) => k !== type).map((k) => (
          <Link key={k} href={`/category/${k}/`} className="pill pill-outline">{types[k]}</Link>
        ))}
      </nav>
      <nav className="collection-links" aria-label={x.brands}>
        {brandPages().filter((b) => b.slug !== brandSlug).map((b) => (
          <Link key={b.slug} href={`/brand/${b.slug}/`} className="pill pill-outline">{b.name}</Link>
        ))}
      </nav>
      <p style={{ textAlign: "center", marginTop: 20 }}>
        <Link href="/shop/" className="link-line">{x.all}</Link>
      </p>
    </div>
  );
}
