"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import ProductCard from "@/components/ProductCard";
import SkinShop from "@/components/SkinShop";
import SectionTitle from "@/components/SectionTitle";
import HeroVideo from "@/components/HeroVideo";
import Icon from "@/components/Icons";
import BrandCarousel from "@/components/BrandCarousel";
import FeatureBanner from "@/components/FeatureBanner";
import Wheel from "@/components/Wheel";
import Reviews from "@/components/Reviews";
import PostCard from "@/components/PostCard";
import { getPosts } from "@/lib/blog";
import { useLang } from "@/components/LangProvider";
import { getAllProducts, getBestsellers, getNewest, usedTypes, catPhoto } from "@/lib/products";
import site from "@/data/site.json";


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

export default function HomeClient() {
  const [go, setGo] = useState(false);
  const mounted = useRef(Date.now());
  // Texts come in once the video is playing (after the loading star), or after 2.5s at the latest.
  // Texts come in ~2s after the video shows (or 3.5s at the latest, e.g. if autoplay is blocked)
  const started = useRef(false);
  const onVideo = useCallback(() => {
    if (started.current) return;
    started.current = true;
    setTimeout(() => setGo(true), 2000);
  }, []);
  useEffect(() => {
    window.addEventListener("hero-video-ready", onVideo);
    const id = setTimeout(() => setGo(true), 3500);
    return () => {
      clearTimeout(id);
      window.removeEventListener("hero-video-ready", onVideo);
    };
  }, [onVideo]);
  const { t, types, lang } = useLang();
  const dir = lang === "fa" ? "rtl" : "ltr";
  const bestsellers = getBestsellers();
  const newest = getNewest(8);

  return (
    <div className="home-cream">
      <section className={`hero hero-video ${go ? "go" : ""}`}>
        <HeroVideo onPlaying={onVideo} />
        <div className="container hero-content">
          <span className="kicker h-kicker">{t("home.kicker")}</span>
          <h1>
            <span className="h-line">
              <span className="h-inner" style={{ "--d": "0.15s" }}>
                {t("home.title1")}
              </span>
            </span>
            <span className="h-line">
              <span className="h-inner" style={{ "--d": "0.3s" }}>
                {t("home.title2")}
              </span>
            </span>
          </h1>
          <p className="h-sub">{t("home.sub")}</p>
          <div className="hero-actions h-actions">
            <Link href="/shop" className="btn btn-ink">
              {t("home.cta")}
            </Link>
            <Link href="/skin-test" className="btn btn-glass-line">
              {t("home.cta2")}
            </Link>
          </div>
        </div>
        <button
          className="scroll-cue"
          onClick={() => document.getElementById("after-hero")?.scrollIntoView({ behavior: "smooth" })}
          aria-label={t("home.scroll")}
        >
          <span className="scroll-cue-ring">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
            <svg className="second" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>
        </button>
      </section>


      <section className="section" id="after-hero">
        <div className="container">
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
        </div>
      </section>

      <section className="section section-fbn">
        <div className="container">
          <FeatureBanner products={bestsellers} />
          <div className="center-row">
            <Link href="/shop" className="link-line">
              {t("home.all")}
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="newest">
        <div className="container">
          <SectionTitle center kicker={t("home.newKicker")}>
            {t("home.new")}
          </SectionTitle>
          <div className="hrow">
            {newest.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <Reviews kicker={t("home.revKicker")} title={t("home.rev")} />
      <section className="section">
        <div className="container">
          <SectionTitle center kicker={t("home.catKicker")}>
            {t("home.cat")}
          </SectionTitle>
          <Wheel
            dir={dir}
            items={Object.entries(usedTypes(types)).map(([key, label]) => ({
              key,
              href: `/shop?type=${key}`,
              label,
              node: (
                <img
                  className="wheel-photo"
                  src={catPhoto(key)}
                  alt={label}
                  width="420"
                  height="420"
                  loading="lazy"
                  draggable="false"
                />
              ),
            }))}
          />
        </div>
      </section>

      <section className="section" id="skin-shop">
        <div className="container">
          <SectionTitle center kicker={t("home.skinKicker")}>
            {t("home.skin")}
          </SectionTitle>
          <SkinShop />
        </div>
      </section>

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
