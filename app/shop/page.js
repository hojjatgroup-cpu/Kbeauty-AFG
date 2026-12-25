import { Suspense } from "react";
import ShopClient, { ShopHeading, ShopList } from "./ShopClient";

export const metadata = {
  title: "خرید محصولات کره‌ای (کوریایی) اورجینال در افغانستان",
  description: "خرید آنلاین محصولات اورجینال کوریایی و کره‌ای مراقبت پوست (اصل) در افغانستان: ضدآفتاب، سرم، کرم، تونر و شوینده؛ فیلتر بر اساس نوع پوست چرب، خشک، مختلط و حساس.",
  alternates: { canonical: "/shop/" },
  openGraph: { title: "خرید محصولات کره‌ای (کوریایی) اورجینال در افغانستان", description: "خرید آنلاین محصولات اورجینال کوریایی و کره‌ای مراقبت پوست (اصل) در افغانستان: ضدآفتاب، سرم، کرم، تونر و شوینده؛ فیلتر بر اساس نوع پوست چرب، خشک، مختلط و حساس.", url: "/shop/" },
};

export default function ShopPage() {
  return (
    <div className="container page">
      <ShopHeading />
      <Suspense fallback={<ShopList />}>
        <ShopClient />
      </Suspense>
    </div>
  );
}
