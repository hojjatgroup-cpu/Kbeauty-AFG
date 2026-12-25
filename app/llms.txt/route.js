// /llms.txt — a short plain-text guide to the shop for AI assistants (built from the site data).
import products from "@/data/products.json";
import brands from "@/data/brands.json";
import posts from "@/data/blog.json";
import { brandHref } from "@/lib/collections";
import site from "@/data/site.json";

export const dynamic = "force-static";
const SITE = "https://kbeautyaf.com";

const TYPE = { cleanser: "Cleansers", toner: "Toners", serum: "Serums & ampoules", cream: "Creams & moisturizers", sunscreen: "Sunscreens", mask: "Masks", hair: "Hair care", body: "Body care" };

export function GET() {
  const groups = {};
  for (const p of products) (groups[p.type] ||= []).push(p);
  const lines = [
    "# K Beauty AFG (کی بیوتی افغانستان)",
    "",
    "> Online shop for authentic (original) Korean skincare in Afghanistan. Products are sourced directly from South Korea, delivered to every province of Afghanistan, with cash on delivery. Site languages: Dari/Persian, English, Korean.",
    "",
    "- Website: " + SITE,
    "- Instagram: https://instagram.com/" + site.instagram,
    "- Email: " + (site.email || "support@kbeautyaf.com"),
    "- Payment: cash on delivery · Prices in Afghani (AFN)",
    "- Free skin-type quiz with product suggestions: " + SITE + "/skin-test/",
    "- How to check a product is original: " + SITE + "/authenticity/",
    "",
    "## Brands",
    "",
    ...brands.map((b) => `- [${b.name}](${SITE}${brandHref(b.slug)})`),
    "",
  ];
  for (const [type, list] of Object.entries(groups)) {
    lines.push(`## ${TYPE[type] || type}`, "");
    for (const p of list) {
      const name = p.name_en || p.name;
      const full = name.toLowerCase().startsWith(p.brand.toLowerCase()) ? name : `${p.brand} ${name}`;
      const desc = (p.short_en || "").replace(/\s+/g, " ").trim();
      lines.push(`- [${full}](${SITE}/product/${p.slug}/): ${p.price} AFN${desc ? ". " + desc : ""}`);
    }
    lines.push("");
  }
  lines.push("## Guides", "");
  for (const p of posts) lines.push(`- [${(p.title && (p.title.en || p.title.fa)) || p.slug}](${SITE}/blog/${p.slug}/)`);
  lines.push("", "## Pages", "", `- [All products](${SITE}/shop/)`, `- [FAQ](${SITE}/faq/)`, `- [About](${SITE}/about/)`, `- [Contact](${SITE}/contact/)`, "");
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
