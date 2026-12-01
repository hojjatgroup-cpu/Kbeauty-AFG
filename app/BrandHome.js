"use client";

// Brand-style home page (trial, 1 Dec). The previous home is HomeClient.js; switch back in app/page.js.
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import HeroVideo from "@/components/HeroVideo";
import PostCard from "@/components/PostCard";
import { getPosts } from "@/lib/blog";
import { useLang } from "@/components/LangProvider";
import { getAllProducts, num } from "@/lib/products";
import reviews from "@/data/reviews.json";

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


const B = {
  fa: {
    eye: "K BEAUTY AFG · اورجینال کوریایی",
    t1: "پوستت را",
    t2: "آهسته بشناس.",
    story: "داستان ما",
    shop: "کشف محصولات",
    man1: "ما محصول نمی‌فروشیم؛",
    man2: "روتین",
    man3: "می‌سازیم.",
    man4: "اورجینال از کوریا، انتخاب‌شده برای پوستِ تو.",
    way: "THE K BEAUTY AFG WAY",
    n1: "اورجینال",
    n2: "ولایت",
    n3: "دقیقه تست پوست",
    ritEye: "RITUALS",
    ritT1: "صبح سبک،",
    ritT2: "شب عمیق.",
    am: "روتین صبح",
    pm: "روتین شب",
    amSub: "۴ قدم · ۳ دقیقه",
    pmSub: "۴ قدم · ۵ دقیقه",
    amSteps: [["شوینده", "cleanser"], ["تونر", "toner"], ["سرم", "serum"], ["ضدآفتاب", "sunscreen"]],
    pmSteps: [["شوینده", "cleanser"], ["تونر", "toner"], ["سرم", "serum"], ["کرم", "cream"]],
    test: "روتین مناسب پوستت را پیدا کن",
    featEye: "THE ESSENTIAL",
    featT: "یک قطره، رطوبت تمام روز.",
    discover: "کشف کنید",
    journal: "JOURNAL",
    journalT: "دانستنی‌های پوست",
    all: "همهٔ مقاله‌ها",
    shopAll: "همهٔ محصولات",
  },
  en: {
    eye: "K BEAUTY AFG · AUTHENTIC KOREAN",
    t1: "Get to know",
    t2: "your skin, slowly.",
    story: "Our story",
    shop: "Discover products",
    man1: "We don't just sell products;",
    man2: "we build",
    man3: "routines.",
    man4: "Authentic from Korea, chosen for your skin.",
    way: "THE K BEAUTY AFG WAY",
    n1: "Authentic",
    n2: "Provinces",
    n3: "Minute skin test",
    ritEye: "RITUALS",
    ritT1: "Light mornings,",
    ritT2: "deep nights.",
    am: "Morning routine",
    pm: "Night routine",
    amSub: "4 steps · 3 minutes",
    pmSub: "4 steps · 5 minutes",
    amSteps: [["Cleanser", "cleanser"], ["Toner", "toner"], ["Serum", "serum"], ["Sunscreen", "sunscreen"]],
    pmSteps: [["Cleanser", "cleanser"], ["Toner", "toner"], ["Serum", "serum"], ["Cream", "cream"]],
    test: "Find the right routine for your skin",
    featEye: "THE ESSENTIAL",
    featT: "One drop, hydration all day.",
    discover: "Discover",
    journal: "JOURNAL",
    journalT: "Skin notes",
    all: "All articles",
    shopAll: "All products",
  },
};
B.ko = B.en;
const FEATURED = "torriden-dive-in-serum";

export default function BrandHome() {
  const [go, setGo] = useState(false);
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
  const { t, lang } = useLang();
  const b = B[lang] || B.fa;
  const pick = (o) => (o && (o[lang] || o.en || o.fa)) || "";
  const feat = getAllProducts().find((p) => p.slug === FEATURED) || getAllProducts()[0];
  const quote = reviews[0];

  return (
    <div className="bh">
      <section className={`hero hero-video bh-hero ${go ? "go" : ""}`}>
        <HeroVideo onPlaying={onVideo} />
        <div className="container hero-content">
          <span className="kicker h-kicker bh-eye">{b.eye}</span>
          <h1>
            <span className="h-line"><span className="h-inner" style={{ "--d": "0.15s" }}>{b.t1}</span></span>
            <span className="h-line"><span className="h-inner bh-strong" style={{ "--d": "0.3s" }}>{b.t2}</span></span>
          </h1>
          <div className="hero-actions h-actions">
            <Link href="/shop" className="btn btn-ink">{b.shop}</Link>
            <Link href="/about" className="bh-link bh-link-light">{b.story} ←</Link>
          </div>
        </div>
        <button className="scroll-cue" onClick={() => document.getElementById("after-hero")?.scrollIntoView({ behavior: "smooth" })} aria-label={t("home.scroll")}>
          <span className="scroll-cue-ring">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
            <svg className="second" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
          </span>
        </button>
      </section>

      <section className="bh-man" id="after-hero">
        <p>
          {b.man1}
          <br />
          <b>{b.man2}</b> {b.man3}
          <br />
          {b.man4}
        </p>
        <small>{b.way}</small>
      </section>

      <div className="container">
        <div className="bh-num">
          <div><b>{num(100, lang)}{lang === "fa" ? "٪" : "%"}</b><span>{b.n1}</span></div>
          <div><b>{num(34, lang)}</b><span>{b.n2}</span></div>
          <div><b>{num(1, lang)}</b><span>{b.n3}</span></div>
        </div>
      </div>

      <section className="container bh-sec">
        <div className="bh-eye2">{b.ritEye}</div>
        <h2 className="bh-h2">{b.ritT1}<br />{b.ritT2}</h2>
        <div className="bh-rit">
          {[["am", b.am, b.amSub, b.amSteps], ["pm", b.pm, b.pmSub, b.pmSteps]].map(([k, title, sub, steps]) => (
            <div key={k} className={`bh-rit-card ${k}`}>
              <h3>{title}</h3>
              <p>{sub}</p>
              <ol>
                {steps.map(([label, type], i) => (
                  <li key={type + i}>
                    <Link href={`/shop?type=${type}`}>
                      <span>{num(i + 1, lang)}</span> {label}
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <Link href="/skin-test" className="bh-link">{b.test} ←</Link>
      </section>

      {feat && (
        <section className="container bh-sec">
          <div className="bh-eye2">{b.featEye}</div>
          <h2 className="bh-h2">{b.featT}</h2>
          <Link href={`/product/${feat.slug}`} className="bh-feat">
            <img src={feat.image} alt={feat.name} width="300" height="300" loading="lazy" />
            <div>
              <small>{feat.brand}</small>
              <h3>{pick({ fa: feat.name, en: feat.name_en, ko: feat.name_ko })}</h3>
              <p>{pick({ fa: feat.short, en: feat.short_en, ko: feat.short_ko })}</p>
              <span className="bh-link">{b.discover} ←</span>
            </div>
          </Link>
          <div className="center-row" style={{ marginTop: 18 }}>
            <Link href="/shop" className="btn btn-ink">{b.shopAll}</Link>
          </div>
        </section>
      )}

      {quote && (
        <section className="bh-quote">
          <p>«{pick(quote)}»</p>
          <span>— {lang === "fa" ? "از پیام‌های مشتری‌ها" : "From our customers"}</span>
        </section>
      )}

      <section className="container bh-sec">
        <div className="bh-eye2">{b.journal}</div>
        <h2 className="bh-h2">{b.journalT}</h2>
        <div className="post-list">
          {getPosts().slice(0, 2).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
        <div className="center-row" style={{ marginTop: 12 }}>
          <Link href="/blog" className="bh-link">{b.all} ←</Link>
        </div>
      </section>

      <section className="container bh-about">
        <h2>{(ABOUT[lang] || ABOUT.fa).h}</h2>
        {(ABOUT[lang] || ABOUT.fa).p.map((x, i) => (
          <p key={i}>{x}</p>
        ))}
        <Link href="/authenticity" className="bh-link">{(ABOUT[lang] || ABOUT.fa).more}</Link>
      </section>
    </div>
  );
}
