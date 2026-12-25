import CategoriesClient from "./CategoriesClient";

export const metadata = {
  title: "دسته‌بندی محصولات کوریایی: سرم، کرم، ضدآفتاب و شوینده",
  description: "دسته‌بندی محصولات اورجینال کره‌ای: شوینده، تونر، سرم، کرم، ضدآفتاب، مراقبت مو و بدن.",
  alternates: { canonical: "/categories/" },
};

export default function Page() {
  return <CategoriesClient />;
}
