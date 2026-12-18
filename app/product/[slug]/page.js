import { notFound } from "next/navigation";
import ProductClient from "./ProductClient";
import { getAllProducts, getProduct } from "@/lib/products";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const title = p.seoTitle || p.name;
  const description = p.seoDescription || p.short || p.name;
  const url = `/product/${p.slug}/`;
  const images = p.image ? [{ url: p.image, width: 720, height: 720, alt: title }] : [];
  return {
    title,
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
    name: `${p.brand} ${p.name_en || p.name}`,
    alternateName: p.name,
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
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd(p)) }} />
      <ProductClient slug={slug} />
    </>
  );
}
