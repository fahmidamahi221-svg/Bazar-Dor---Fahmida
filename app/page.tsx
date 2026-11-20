"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import Image from "next/image";

export default function HomePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        const rawList = Array.isArray(data) ? data : data.products || data.data || [];
        
        const formatted = rawList.map((item: any) => ({
          ...item,
          id: item._id || item.id,
          name: item.name || item.title || item.productName || "নামহীন পণ্য",
          unit: item.unit || item.measure || "প্রতি কেজি",
          current_price: Number(item.current_price ?? item.todayPrice ?? item.currentPrice ?? item.offerPrice ?? item.price ?? 0),
          change: Number(item.change ?? item.percentageChange ?? item.priceChange ?? 0),
          emoji: item.emoji || "🍚"
        }));

        setProducts(formatted);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center py-24 text-gray-500 font-medium">লোড হচ্ছে...</div>;
  }

  // ফিল্টারিং
  const priceIncreased = products.filter((p) => p.change > 0);
  const priceDecreased = products.filter((p) => p.change < 0);

  return (
    <div className="space-y-12 pb-16">
      {/* হিরো ব্যানার */}
      <div className="bg-[#f2f7f4] rounded-3xl p-8 border border-[#e2ede6] flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-3 max-w-xl z-10">
          <span className="text-xs bg-[#e1efe6] text-emerald-800 font-medium px-3 py-1 rounded-full">
            বুধবার, ২১ অক্টোবর, ২০২৬
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            আজকের বাজারের দাম এক নজরে
          </h1>
          <p className="text-sm text-gray-600 leading-relaxed">
            চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মশলার দাম — বাজারভিত্তিক বিস্তারিত, গড়, সর্বনিম্ন-সর্বোচ্চ এবং দামের পরিবর্তন এক জায়গায়।
          </p>
          <div className="pt-2">
            <a href="#all-products" className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-all shadow-sm">
              সব পণ্য দেখুন
            </a>
          </div>
        </div>

        <div className="z-10 flex-shrink-0">
          <Image
            src="/bazar-hero.png"
            alt="Bazar Hero Basket"
            width={240}
            height={200}
            className="object-contain drop-shadow-sm"
            priority
          />
        </div>
      </div>

      {/* ১ম লেয়ার: আজ দাম বেড়েছে */}
      {priceIncreased.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
            <span className="text-red-600 font-bold text-lg">▲</span>
            <h2 className="text-xl font-bold text-gray-900">আজ দাম বেড়েছে</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {priceIncreased.map((product, index) => (
              <ProductCard key={product.id || index} product={product} />
            ))}
          </div>
        </div>
      )}

      {/* ২য় লেয়ার: আজ দাম কমেছে */}
      {priceDecreased.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
            <span className="text-emerald-600 font-bold text-lg">▼</span>
            <h2 className="text-xl font-bold text-gray-900">আজ দাম কমেছে</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {priceDecreased.map((product, index) => (
              <ProductCard key={product.id || index} product={product} />
            ))}
          </div>
        </div>
      )}

      {/* ৩য় লেয়ার: সকল পণ্য */}
      <div id="all-products" className="space-y-4 pt-4">
        <div className="flex items-center justify-between border-b border-gray-200 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 font-bold text-lg">🛒</span>
            <h2 className="text-xl font-bold text-gray-900">সকল পণ্য</h2>
          </div>
          <span className="text-xs text-gray-500 font-medium">
            মোট {products.length} টি পণ্য
          </span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5">
          {products.map((product, index) => (
            <ProductCard key={`all-${product.id || index}`} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}