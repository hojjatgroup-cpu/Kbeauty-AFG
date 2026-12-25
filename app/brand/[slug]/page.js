import CollectionView from "@/components/CollectionView";
import JsonLd from "@/components/JsonLd";
import { brandDescription, brandHeading, brandPages, brandText, breadcrumbLd, getBrand, itemListLd, productsOfBrand } from "@/lib/collections";

export const dynamicParams = false;

export function generateStaticParams() {
  return brandPages().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const brand = getBrand(slug);
  const title = brandHeading(brand, "fa");
  const description = brandDescription(brand);
  const url = `/brand/${slug}/`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: [productsOfBrand(brand)[0].image] } };
}

export default async function BrandPage({ params }) {
  const { slug } = await params;
  const brand = getBrand(slug);
  const path = `/brand/${slug}/`;
  return (
    <>
      <JsonLd data={itemListLd(brandHeading(brand, "fa"), path, productsOfBrand(brand))} />
      <JsonLd data={breadcrumbLd([["خانه", "/"], ["برندها", "/brands/"], [brand.name, path]])} />
      <CollectionView brand={slug} />
    </>
  );
}
