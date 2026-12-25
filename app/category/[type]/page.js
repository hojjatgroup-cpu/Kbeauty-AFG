import CollectionView from "@/components/CollectionView";
import JsonLd from "@/components/JsonLd";
import { CATEGORY_TEXT, breadcrumbLd, categoryPages, itemListLd, priceRange, productsOfType } from "@/lib/collections";
import { TYPE_LABELS } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryPages().map((type) => ({ type }));
}

export async function generateMetadata({ params }) {
  const { type } = await params;
  const products = productsOfType(type);
  const title = CATEGORY_TEXT[type].fa.h;
  const brands = [...new Set(products.map((p) => p.brand))].slice(0, 4).join("، ");
  const description = `خرید آنلاین ${title}: ${brands}. قیمت ${priceRange(products)}، ارسال به همهٔ ولایات و پرداخت هنگام تحویل.`;
  const url = `/category/${type}/`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: [products[0].image] } };
}

export default async function CategoryPage({ params }) {
  const { type } = await params;
  const path = `/category/${type}/`;
  return (
    <>
      <JsonLd data={itemListLd(CATEGORY_TEXT[type].fa.h, path, productsOfType(type))} />
      <JsonLd data={breadcrumbLd([["خانه", "/"], ["دسته‌بندی‌ها", "/categories/"], [TYPE_LABELS.fa[type], path]])} />
      <CollectionView type={type} />
    </>
  );
}
