import { notFound } from "next/navigation";
import ProductClient from "./ProductClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, categoryPages } from "@/lib/collections";
import { TYPE_LABELS } from "@/lib/i18n";
import { formatPrice, getAllProducts, getProduct, hasPrice, fullNameEn } from "@/lib/products";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const title = p.seoTitle || p.name;
  const about = (p.seoDescription || p.short || p.name).replace(/[.\s]+$/, "");
  const description = hasPrice(p.price) ? `${about}. قیمت: ${formatPrice(p.price)}، پرداخت هنگام تحویل.` : `${about}.`;
  const url = `/product/${p.slug}/`;
  const images = p.image ? [{ url: p.image, width: 720, height: 720, alt: title }] : [];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "K Beauty AFG", title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images: p.image ? [p.image] : [] },
  };
}

function productLd(p) {
  const SITE = "https://kbeautyaf.com";
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: fullNameEn(p),
    alternateName: [p.name, ...(p.aka || [])],
    image: p.image ? [`${SITE}${p.image}`] : undefined,
    description: p.seoDescription || p.short,
    brand: { "@type": "Brand", name: p.brand },
    sku: p.slug,
    offers: {
      "@type": "Offer",
      url: `${SITE}/product/${p.slug}/`,
      priceCurrency: "AFN",
      price: p.price,
      availability: p.inStock === false ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${SITE}/#store` },
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const trail = [["خانه", "/"], ["محصولات", "/shop/"]];
  if (categoryPages().includes(p.type)) trail.push([TYPE_LABELS.fa[p.type], `/category/${p.type}/`]);
  trail.push([p.name, `/product/${p.slug}/`]);
  return (
    <>
      <JsonLd data={productLd(p)} />
      <JsonLd data={breadcrumbLd(trail)} />
      <ProductClient slug={slug} />
    </>
  );
}
