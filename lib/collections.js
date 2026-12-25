// Category and brand pages (/category/serum/, /brand/anua/).
// A page exists only when it has at least MIN_PRODUCTS products: a page with a single product would
// just repeat that product's own page. Everything else keeps using the shop filter.
import brands from "../data/brands.json";
import { getAllProducts, formatPrice, num } from "./products";
import { TYPE_LABELS } from "./i18n";

export const SITE = "https://kbeautyaf.com";
const MIN_PRODUCTS = 2;

export const productsOfType = (type) => getAllProducts().filter((p) => p.type === type);
export const productsOfBrand = (brand) => getAllProducts().filter((p) => brand.match.includes(p.brand));
export const getBrand = (slug) => brands.find((b) => b.slug === slug);

export const categoryPages = () =>
  Object.keys(TYPE_LABELS.fa).filter((type) => CATEGORY_TEXT[type] && productsOfType(type).length >= MIN_PRODUCTS);
export const brandPages = () => brands.filter((b) => productsOfBrand(b).length >= MIN_PRODUCTS);

export const categoryHref = (type) => (categoryPages().includes(type) ? `/category/${type}/` : `/shop/?type=${type}`);
export const brandHref = (slug) => (brandPages().some((b) => b.slug === slug) ? `/brand/${slug}/` : `/shop/?brand=${slug}`);

export function brandHrefByName(name) {
  const brand = brands.find((b) => b.match.includes(name));
  return brand ? brandHref(brand.slug) : "/shop/";
}

// Lowest and highest price, e.g. "۹۳۰ افغانی تا ۱٬۴۲۰ افغانی"
export function priceRange(products, lang = "fa") {
  const prices = products.map((p) => Number(p.price)).filter((n) => n > 0);
  if (!prices.length) return "";
  const low = formatPrice(Math.min(...prices), lang), high = formatPrice(Math.max(...prices), lang);
  if (low === high) return low;
  return `${low}${{ fa: " تا ", en: " to ", ko: " ~ " }[lang] || " – "}${high}`;
}

const list = (words) => words.join("، ");
const isKorean = (brand) => productsOfBrand(brand).every((p) => p.origin !== "usa");

export const brandHeading = (brand, lang) =>
  lang === "fa" ? `محصولات ${brand.name} (${brand.name_fa}) در افغانستان` : lang === "ko" ? `${brand.name} 제품` : `${brand.name} products in Afghanistan`;

export function brandText(brand, lang) {
  const products = productsOfBrand(brand);
  const labels = TYPE_LABELS[lang] || TYPE_LABELS.fa;
  const types = [...new Set(products.map((p) => (lang === "fa" && p.type === "body" ? "خوشبوکنندهٔ بدن" : labels[p.type])))];
  const n = num(products.length, lang), range = priceRange(products, lang);
  if (lang === "en") return [`${n} ${brand.name} products: ${types.join(", ").toLowerCase()}. Prices: ${range}. Delivery to every province, cash on delivery.`];
  if (lang === "ko") return [`${brand.name} 제품 ${n}개: ${types.join(", ")}. 가격: ${range}. 아프가니스탄 전역 배송, 착불 결제.`];
  const names = [brand.name_fa, ...(brand.aliases_fa || [])].join(" یا ");
  return [
    `${brand.name} (${names}) یک برند ${isKorean(brand) ? "کوریایی (کره‌ای)" : "امریکایی"} است. در K Beauty AFG ${n} محصول از این برند داریم: ${list(types)}. قیمت‌ها: ${range}.`,
    "سفارش به همهٔ ولایات افغانستان ارسال می‌شود و پول را هنگام تحویل می‌پردازید.",
  ];
}

// Short text for search results; the longer brandText is shown on the page itself.
export function brandDescription(brand) {
  const products = productsOfBrand(brand);
  const types = [...new Set(products.map((p) => (p.type === "body" ? "خوشبوکنندهٔ بدن" : TYPE_LABELS.fa[p.type])))];
  return `خرید محصولات ${brand.name} (${brand.name_fa}) در افغانستان: ${list(types)}. قیمت ${priceRange(products)}، پرداخت هنگام تحویل.`;
}

// "کریم" and "سیروم" are the common Afghan spellings, so they appear once next to the standard ones.
export const CATEGORY_TEXT = {
  cleanser: {
    fa: {
      h: "شوینده و فیس‌واش صورت در افغانستان",
      p: [
        "شوینده (فیس‌واش) اولین قدم روتین پوست است: چربی، گرد و خاک و باقی‌ماندهٔ ضدآفتاب را پاک می‌کند تا محصولات بعدی بهتر روی پوست بنشینند.",
        "برای پوست چرب ژل یا فوم، و برای پوست خشک شویندهٔ کرمی و آبرسان انتخاب راحت‌تری است. اگر بعد از شستن پوست‌تان کش می‌آید، شویندهٔ ملایم‌تری انتخاب کنید.",
      ],
    },
    en: { h: "Face cleansers in Afghanistan", p: ["Cleansing is the first step of a routine: it removes oil, dust and leftover sunscreen. Gels and foams suit oily skin; creamy, hydrating cleansers suit dry skin."] },
    ko: { h: "클렌저", p: ["클렌징은 스킨케어의 첫 단계입니다. 지성 피부에는 젤이나 폼, 건성 피부에는 촉촉한 크림 타입이 잘 맞습니다."] },
  },
  serum: {
    fa: {
      h: "سیروم (سرم) کوریایی و کره‌ای صورت در افغانستان",
      p: [
        "سیروم یا سرم بعد از شوینده و تونر و پیش از کرم استفاده می‌شود و هر کدام برای یک نیاز ساخته شده است: هیالورونیک اسید برای رطوبت، نیاسینامید برای یکدست‌تر دیده‌شدن رنگ پوست و رتینال برای مراقبت از خطوط ریز.",
        "اگر تازه شروع می‌کنید، هر بار فقط یک سیروم جدید اضافه کنید. رتینال را شب‌ها بزنید و روز حتماً ضدآفتاب استفاده کنید؛ در دوران بارداری پیش از استفاده از رتینال با داکتر مشورت کنید.",
      ],
    },
    en: { h: "Korean serums in Afghanistan", p: ["Serums go on after cleansing and toner, before cream. Hyaluronic acid adds moisture, niacinamide helps skin tone look more even and retinal is for fine lines. Use retinal at night, wear sunscreen by day, and ask a doctor first if you are pregnant."] },
    ko: { h: "세럼", p: ["세럼은 토너 다음, 크림 전에 사용합니다. 레티날은 밤에 사용하고 낮에는 자외선 차단제를 바르세요. 임신 중이라면 먼저 의사와 상담하세요."] },
  },
  cream: {
    fa: {
      h: "کریم (کرم) کوریایی و کره‌ای صورت در افغانستان",
      p: [
        "کریم رطوبت پوست را نگه می‌دارد و بعد از سرم زده می‌شود. در هوای سرد و خشک زمستان افغانستان این قدم مهم‌تر هم می‌شود.",
        "برای پوست چرب ژل‌کرم سبک، برای پوست خشک کرم غنی‌تر، و برای پوست حساس کرم‌های آرام‌بخش با پانتنول یا جو دوسر را ببینید. نوع پوست مناسب هر کرم در صفحهٔ خودش نوشته شده است.",
      ],
    },
    en: { h: "Korean face creams in Afghanistan", p: ["Cream goes on after serum and keeps moisture in, which matters most in cold, dry winters. Choose a light gel-cream for oily skin, a richer cream for dry skin and a calming one for sensitive skin."] },
    ko: { h: "크림", p: ["크림은 세럼 다음에 발라 수분을 지켜 줍니다. 지성 피부는 가벼운 젤 크림, 건성 피부는 더 진한 크림을 고르세요."] },
  },
  sunscreen: {
    fa: {
      h: "ضدآفتاب کوریایی (کره‌ای) در افغانستان",
      p: [
        "ضدآفتاب آخرین قدم روتین صبح است و هر روز لازم است، حتی در زمستان و هوای ابری. SPF محافظت در برابر UVB و PA محافظت در برابر UVA را نشان می‌دهد.",
        "به اندازهٔ کافی روی صورت و گردن بزنید و اگر بیرون هستید هر دو تا سه ساعت تجدید کنید.",
      ],
    },
    en: { h: "Korean sunscreens in Afghanistan", p: ["Sunscreen is the last step of the morning routine, every day, even in winter. SPF shows UVB protection and PA shows UVA protection. Apply enough, and reapply every 2–3 hours outdoors."] },
    ko: { h: "선크림", p: ["선크림은 아침 스킨케어의 마지막 단계로 매일 바르는 것이 좋습니다. 야외에서는 2~3시간마다 덧발라 주세요."] },
  },
  body: {
    fa: { h: "محصولات کوریایی (کره‌ای) مراقبت و خوشبوکنندهٔ بدن", p: ["محصولات روزانهٔ بدن: اسپری خوشبوکننده و دئودورانت. پیش از استفاده روی پوست حساس، اول روی بخش کوچکی از پوست امتحان کنید."] },
    en: { h: "Korean body care in Afghanistan", p: ["Everyday body care: scented mist and deodorant. On sensitive skin, try a small area first."] },
    ko: { h: "바디 케어", p: ["매일 쓰는 바디 미스트와 데오드란트. 민감한 피부는 먼저 작은 부위에 테스트하세요."] },
  },
};

export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })),
  };
}

export function itemListLd(name, path, products) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    url: SITE + path,
    inLanguage: "fa",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${SITE}/product/${p.slug}/` })),
    },
  };
}
