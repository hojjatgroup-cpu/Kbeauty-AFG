"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ProductCard from "@/components/ProductCard";
import SkinShop from "@/components/SkinShop";
import SectionTitle from "@/components/SectionTitle";
import Icon from "@/components/Icons";
import BrandCarousel from "@/components/BrandCarousel";
import Reviews from "@/components/Reviews";
import PostCard from "@/components/PostCard";
import { getPosts } from "@/lib/blog";
import { useLang } from "@/components/LangProvider";
import { pf } from "@/lib/i18n";
import { getAllProducts, getBestsellers, getNewest, usedTypes, catPhoto } from "@/lib/products";


const ABOUT = {
  fa: {
    h: "کی بیوتی افغانستان؛ محصولات اورجینال کوریایی (کره‌ای) در افغانستان",
    p: [
      "K Beauty AFG (کی بیوتی افغانستان) فروشگاه آنلاین محصولات اورجینال کوریایی و کره‌ای مراقبت پوست در افغانستان است. همهٔ محصولات اصل هستند و مستقیم از کوریای جنوبی (کره جنوبی) تهیه می‌شوند؛ اصل بودن‌شان قابل بررسی است.",
      "از ضدآفتاب و سرم تا کرم، تونر، شوینده و ماسک کوریایی، از برندهای معتبر کره‌ای مثل Anua، COSRX، Beauty of Joseon، SKIN1004، Torriden و medicube. سفارش به همهٔ ولایات افغانستان ارسال می‌شود و پرداخت هنگام تحویل است.",
    ],
    more: "بررسی اورجینال بودن محصولات",
  },
  en: {
    h: "K Beauty Afghanistan: authentic Korean skincare in Afghanistan",
    p: [
      "K Beauty AFG is an online shop for authentic Korean skincare in Afghanistan. Every product comes directly from South Korea and can be checked for authenticity.",
      "Sunscreens, serums, creams, toners, cleansers and masks from trusted Korean brands like Anua, COSRX, Beauty of Joseon, SKIN1004, Torriden and medicube. We deliver to every province of Afghanistan, with cash on delivery.",
    ],
    more: "How to check authenticity",
  },
  ko: {
    h: "K Beauty 아프가니스탄: 아프가니스탄의 정품 한국 스킨케어",
    p: [
      "K Beauty AFG는 아프가니스탄의 정품 한국 스킨케어 온라인 스토어입니다. 모든 제품은 대한민국에서 직접 공급되며 정품 여부를 확인할 수 있습니다.",
      "Anua, COSRX, Beauty of Joseon, SKIN1004, Torriden, medicube 등 믿을 수 있는 한국 브랜드의 선크림, 세럼, 크림, 토너, 클렌저, 마스크를 판매합니다. 아프가니스탄 전 지역 배송, 배송 시 현금 결제.",
    ],
    more: "정품 확인 방법",
  },
};

const TX = {
  fa: {
    search: "جستجوی محصول، برند یا نگرانی پوستی",
    s1k: "New in", s1t: "تازه‌ها رسیدند", s1p: "محصولات جدید و اورجینال، مستقیم از کوریای جنوبی.", s1c: "مشاهدهٔ تازه‌ها",
    s2k: "Best seller", s2t: "پرفروش‌ترین‌های هفته", s2p: "محبوب‌ترین انتخاب‌های مشتریان K Beauty AFG.", s2c: "دیدن رنکینگ",
    s3k: "Skin test", s3t: "پوستت را بشناس", s3p: "تست یک‌دقیقه‌ای و محصولات مناسب پوست تو.", s3c: "شروع تست",
    rank: "پرفروش‌های هفته", all: "همه", newT: "تازه رسیده", skinT: "بر اساس نوع پوست", see: "همه",
    testT: "پوستت را بشناس", testP: "تست یک‌دقیقه‌ای و روتین پیشنهادی", testC: "شروع تست",
  },
  en: {
    search: "Search products, brands or skin concerns",
    s1k: "New in", s1t: "New arrivals are here", s1p: "New, authentic products straight from South Korea.", s1c: "See what's new",
    s2k: "Best seller", s2t: "This week's best sellers", s2p: "The most-loved picks of K Beauty AFG customers.", s2c: "See ranking",
    s3k: "Skin test", s3t: "Know your skin", s3p: "A one-minute test and products that suit you.", s3c: "Start the test",
    rank: "Best sellers this week", all: "All", newT: "New arrivals", skinT: "Shop by skin type", see: "All",
    testT: "Know your skin", testP: "One-minute test and a suggested routine", testC: "Start the test",
  },
  ko: {
    search: "제품, 브랜드, 피부 고민 검색",
    s1k: "New in", s1t: "신상품 입고", s1p: "한국에서 직접 온 새로운 정품.", s1c: "신상품 보기",
    s2k: "Best seller", s2t: "이번 주 베스트셀러", s2p: "K Beauty AFG 고객이 가장 사랑한 제품.", s2c: "랭킹 보기",
    s3k: "Skin test", s3t: "내 피부 알아보기", s3p: "1분 테스트와 맞춤 제품.", s3c: "테스트 시작",
    rank: "이번 주 베스트", all: "전체", newT: "신상품", skinT: "피부 타입별 쇼핑", see: "전체",
    testT: "내 피부 알아보기", testP: "1분 테스트와 추천 루틴", testC: "테스트 시작",
  },
};

function SecHead({ en, title, href, see }) {
  return (
    <div className="lx-head">
      <div>
        <span className="lx-en">{en}</span>
        <h2>{title}</h2>
      </div>
      {href && <Link href={href} className="lx-see">{see}</Link>}
    </div>
  );
}

export default function HomeClient() {
  const { t, types, lang } = useLang();
  const x = TX[lang] || TX.fa;
  const dir = lang === "fa" ? "rtl" : "ltr";
  const all = getAllProducts().filter((p) => p.inStock !== false);
  const bestsellers = getBestsellers().filter((p) => p.inStock !== false);
  const newest = getNewest(8);
  const slides = [
    { v: "hero5", slug: "torriden-dive-in-serum" },
    { v: "hero2", slug: "dr-althea-345-relief-cream" },
    { v: "hero3", slug: "skin1004-hyalu-cica-water-fit-sun-serum" },
    { v: "hero6", href: "/categories", en: "K-Beauty", label: { fa: "مراقبت پوست به سبک کره‌ای", en: "Korean-style skincare", ko: "한국식 스킨케어" } },
  ].map((x) => ({ ...x, p: getAllProducts().find((p) => p.slug === x.slug) }));
  const [slide, setSlide] = useState(0);
  // start on a random video each visit so people see all of them
  useEffect(() => {
    setSlide(Math.floor(Math.random() * slides.length));
  }, [slides.length]);
  const [ending, setEnding] = useState(false);
  const vids = useRef([]);
  useEffect(() => {
    vids.current.forEach((el, i) => {
      if (!el) return;
      if (i === slide) {
        setEnding(false);
        el.currentTime = 0;
        el.play().catch(() => {});
      } else el.pause();
    });
    // fallback in case a video never fires "ended"
    const id = setTimeout(() => setSlide((n) => (n + 1) % slides.length), 15000);
    return () => clearTimeout(id);
  }, [slide, slides.length]);
  const [tab, setTab] = useState("all");
  const typeList = Object.entries(usedTypes(types));
  const ranked = all
    .filter((p) => tab === "all" || p.type === tab)
    .sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0))
    .slice(0, 4);
  const [q, setQ] = useState("");

  return (
    <div className="home-cream lx-home">
      <div className="container">
        <form
          className="lx-search glass-lux"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = `/shop/?q=${encodeURIComponent(q)}`;
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={x.search} aria-label={x.search} />
        </form>

        <section className="lx-hero lx-hero-video glass-lux" aria-roledescription="carousel">
          {slides.map((sl, i) => (
            <Link
              key={sl.v}
              href={sl.href || `/product/${sl.slug}`}
              className={`lx-slide ${i === slide ? "on" : ""} ${i === slide && ending ? "ending" : ""}`}
              aria-hidden={i !== slide}
              tabIndex={i === slide ? 0 : -1}
            >
              <video
                ref={(el) => (vids.current[i] = el)}
                src={`/video/${sl.v}.mp4`}
                poster={`/video/${sl.v}-poster.jpg`}
                muted
                playsInline
                preload={i === slide || i === (slide + 1) % slides.length ? "auto" : "none"}
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  if (i === slide && v.duration && v.duration - v.currentTime < 0.9) setEnding(true);
                }}
                onEnded={() => setSlide((n) => (n + 1) % slides.length)}
              />
              {sl.label && (
                <span className="lx-vlabel">
                  <span>{sl.en}</span>
                  <strong>{sl.label[lang] || sl.label.fa}</strong>
                </span>
              )}
              {sl.p && (
                <span className="lx-vlabel">
                  <span>{sl.p.brand}</span>
                  <strong>{pf(sl.p, "name", lang)}</strong>
                </span>
              )}
            </Link>
          ))}
          <div className="lx-dots">
            {slides.map((_, i) => (
              <button key={i} className={i === slide ? "on" : ""} onClick={() => setSlide(i)} aria-label={`${i + 1}`} />
            ))}
          </div>
        </section>

        <nav className="lx-cats" aria-label={t("home.cat")}>
          {typeList.map(([key, label]) => (
            <Link key={key} href={`/shop?type=${key}`}>
              <span className="lx-cat-ring glass-lux"><img src={catPhoto(key)} alt="" width="60" height="60" loading="lazy" /></span>
              {label}
            </Link>
          ))}
        </nav>

        <section id="ranking" className="lx-sec">
          <SecHead en="Ranking" title={x.rank} href="/shop" see={x.see} />
          <div className="lx-tabs">
            <button className={tab === "all" ? "on" : ""} onClick={() => setTab("all")}>{x.all}</button>
            {typeList.map(([key, label]) => (
              <button key={key} className={tab === key ? "on" : ""} onClick={() => setTab(key)}>{label}</button>
            ))}
          </div>
          <div className="grid">
            {ranked.map((p, i) => (
              <ProductCard key={p.slug} product={p} rank={i + 1} />
            ))}
          </div>
        </section>

        <section id="newest" className="lx-sec">
          <SecHead en="Just arrived" title={x.newT} href="/shop" see={x.see} />
          <div className="hrow">
            {newest.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>

        <section id="skin-shop" className="lx-sec">
          <SecHead en="Shop by skin" title={x.skinT} />
          <div className="glass-lux lx-skinbox"><SkinShop /></div>
        </section>

        <section className="lx-test">
          <div>
            <strong>{x.testT}</strong>
            <p>{x.testP}</p>
          </div>
          <Link href="/skin-test">{x.testC}</Link>
        </section>

        <section id="after-hero" className="lx-sec">
          <div className="trust">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="trust-item">
                <span className="trust-ico">
                  <Icon name={["original", "delivery", "consult", "support"][n - 1]} />
                </span>
                <strong>{t(`trust.${n}`)}</strong>
                <span>{t(`trust.${n}t`)}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Reviews kicker={t("home.revKicker")} title={t("home.rev")} />
      <section className="section">
        <div className="container">
          <SectionTitle center kicker={t("home.brandKicker")}>
            {t("home.brand")}
          </SectionTitle>
          <BrandCarousel dir={dir} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="soft-banner">
            <span className="kicker">{t("home.testKicker")}</span>
            <h2>{t("home.test")}</h2>
            <p>{t("home.testSub")}</p>
            <Link href="/skin-test" className="btn btn-ink">
              {t("home.testCta")}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle center kicker={t("home.blogKicker")}>
            {t("home.blog")}
          </SectionTitle>
          <div className="post-list">
            {getPosts()
              .slice(0, 2)
              .map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container prose" style={{ maxWidth: 760, textAlign: "center" }}>
          <h2 style={{ fontSize: "1.25rem", marginBottom: 12 }}>{(ABOUT[lang] || ABOUT.fa).h}</h2>
          {(ABOUT[lang] || ABOUT.fa).p.map((x, i) => (
            <p key={i} className="muted">{x}</p>
          ))}
          <Link href="/authenticity" className="link-line">
            {(ABOUT[lang] || ABOUT.fa).more}
          </Link>
        </div>
      </section>
    </div>
  );
}
