import products from "@/data/products.json";
import posts from "@/data/blog.json";
import { brandPages, categoryPages } from "@/lib/collections";

export const dynamic = "force-static";
const SITE = "https://kbeautyaf.com";

// lastmod is only given where a real date is known (blog posts): the build date on every page would tell Google nothing.
export default function sitemap() {
  const pages = ["", "shop", "blog", "skin-test", "faq", "about", "contact", "authenticity", "categories", "brands"].map((p) => ({
    url: `${SITE}/${p ? p + "/" : ""}`,
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.7,
  }));
  const collections = [...categoryPages().map((type) => `category/${type}`), ...brandPages().map((b) => `brand/${b.slug}`)].map((path) => ({
    url: `${SITE}/${path}/`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));
  return [
    ...pages,
    ...collections,
    ...products.map((p) => ({ url: `${SITE}/product/${p.slug}/`, images: p.image ? [`${SITE}${p.image}`] : undefined, changeFrequency: "weekly", priority: 0.8 })),
    ...posts.map((p) => ({ url: `${SITE}/blog/${p.slug}/`, lastModified: p.date, changeFrequency: "monthly", priority: 0.6 })),
  ];
}
