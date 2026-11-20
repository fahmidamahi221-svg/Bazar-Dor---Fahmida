
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface MarketPrice {
  market: string;
  division: string;
  minPrice: number;
  maxPrice: number;
  avgPrice: number;
}

interface ProductDetail {
  id: string;
  name: string;
  category: string;
  unit: string;
  icon: string;
  todayPrice: number;
  priceChange: number;
  minPrice: number;
  maxPrice: number;
  avgPrice: number;
  markets: MarketPrice[];
}

export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  // Next.js 14: params সরাসরি ব্যবহার করা হবে
  const productId = params.id;

  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Product details API থেকে load করা
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(
          `/api/products/${encodeURIComponent(productId)}`
        );

        if (!res.ok) {
          throw new Error("Product data পাওয়া যায়নি");
        }

        const data = await res.json();

        setProduct({
          ...data,
          markets: Array.isArray(data.markets) ? data.markets : [],
        });

      } catch (err) {
        console.error("Error fetching product details:", err);
        setError("পণ্যের তথ্য লোড করা সম্ভব হয়নি। আবার চেষ্টা করো।");
      } finally {
        setLoading(false);
      }
    }

    if (productId) {
      loadData();
    }
  }, [productId]);

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f3f6f1] flex items-center justify-center text-gray-500 font-sans">
        লোড হচ্ছে...
      </div>
    );
  }

  // Error screen
  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#f3f6f1] flex flex-col items-center justify-center text-gray-500 font-sans p-4">
        <h2 className="text-xl font-bold mb-3">
          {error || "কোনো তথ্য পাওয়া যায়নি।"}
        </h2>

        <Link
          href="/"
          className="bg-emerald-600 text-white px-6 py-2 rounded-xl"
        >
          হোম পেজে ফিরে যান
        </Link>
      </div>
    );
  }

  const isUp = Number(product.priceChange) > 0;
  const isDown = Number(product.priceChange) < 0;

  return (
    <div className="min-h-screen bg-[#f3f6f1] text-gray-800 p-4 md:p-8 font-sans">

      <div className="max-w-5xl mx-auto space-y-6">

        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 flex items-center space-x-2">
          <Link href="/" className="hover:underline">
            হোম
          </Link>

          <span>/</span>

          <span className="text-gray-700 font-medium">
            {product.category}
          </span>

          <span>/</span>

          <span className="text-gray-700 font-medium">
            {product.name}
          </span>
        </nav>

        {/* Product Header Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">

          <div className="flex items-center space-x-4">

            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-3xl border border-gray-200">
              {product.icon || "🍚"}
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {product.name}
              </h1>

              <p className="text-sm text-gray-500">
                {product.unit} • {product.category}
              </p>

              <p className="text-xs text-gray-400 mt-1">
                গতকালের তুলনায় আজ বাজারদরে তারতম্য রয়েছে
              </p>
            </div>

          </div>

          {/* Today's Price */}
          <div className="bg-[#edf3e8] border border-[#d8e7d0] rounded-xl p-4 text-center min-w-[140px]">

            <span className="text-xs text-gray-500 block font-medium">
              আজকের গড় দাম
            </span>

            <span className="text-2xl font-extrabold text-gray-900 block my-0.5">
              {product.todayPrice}
              <span className="text-sm font-normal">
                {" "}টাকা
              </span>
            </span>

            <span
              className={`text-xs font-semibold flex items-center justify-center gap-1 ${
                isUp
                  ? "text-red-500"
                  : isDown
                  ? "text-emerald-600"
                  : "text-gray-500"
              }`}
            >
              {isUp ? "▲" : isDown ? "▼" : "—"}
              {Math.abs(Number(product.priceChange))}%
            </span>

          </div>
        </div>

        {/* Price Summary */}
        <div>

          <h2 className="text-base font-bold text-gray-800 mb-3">
            দামের সারসংক্ষেপ
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Minimum Price */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">

              <span className="text-xs text-gray-500 font-medium">
                সর্বনিম্ন দর
              </span>

              <div className="text-xl font-bold text-emerald-600 my-1">
                {product.minPrice}
                <span className="text-xs text-gray-700"> টাকা</span>
              </div>

              <p className="text-xs text-gray-400">
                সবচেয়ে কম দামের বাজার
              </p>

            </div>

            {/* Maximum Price */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">

              <span className="text-xs text-gray-500 font-medium">
                সর্বাধিক দর
              </span>

              <div className="text-xl font-bold text-red-500 my-1">
                {product.maxPrice}
                <span className="text-xs text-gray-700"> টাকা</span>
              </div>

              <p className="text-xs text-gray-400">
                সবচেয়ে বেশি দামের বাজার
              </p>

            </div>

            {/* Average Price */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">

              <span className="text-xs text-gray-500 font-medium">
                গড় দর
              </span>

              <div className="text-xl font-bold text-emerald-600 my-1">
                {product.avgPrice}
                <span className="text-xs text-gray-700"> টাকা</span>
              </div>

              <p className="text-xs text-gray-400">
                প্রতি ইউনিটের হিসাবে
              </p>

            </div>

          </div>
        </div>

        {/* Market Wise Price Table */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">

          <h2 className="text-base font-bold text-gray-800 mb-4">
            বাজারভিত্তিক আজকের দাম
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full text-left text-sm">

              <thead>
                <tr className="border-b border-gray-100 text-gray-400 text-xs uppercase font-medium">

                  <th className="py-3 px-2">
                    বাজার
                  </th>

                  <th className="py-3 px-2">
                    বিভাগ
                  </th>

                  <th className="py-3 px-2 text-right">
                    সর্বনিম্ন
                  </th>

                  <th className="py-3 px-2 text-right">
                    সর্বাধিক
                  </th>

                  <th className="py-3 px-2 text-right">
                    গড়
                  </th>

                </tr>
              </thead>

              <tbody className="divide-y divide-gray-50">

                {product.markets.map((item, index) => (

                  <tr
                    key={index}
                    className="hover:bg-gray-50/50 transition-colors"
                  >

                    <td className="py-3 px-2 font-medium text-gray-800">
                      {item.market}
                    </td>

                    <td className="py-3 px-2 text-gray-500">
                      {item.division}
                    </td>

                    <td className="py-3 px-2 text-right text-gray-700">
                      {item.minPrice} টাকা
                    </td>

                    <td className="py-3 px-2 text-right text-gray-700">
                      {item.maxPrice} টাকা
                    </td>

                    <td className="py-3 px-2 text-right font-semibold text-gray-900">
                      {item.avgPrice} টাকা
                    </td>

                  </tr>

                ))}

              </tbody>
            </table>

            {product.markets.length === 0 && (
              <p className="text-center text-gray-400 py-8">
                কোনো বাজারের তথ্য পাওয়া যায়নি।
              </p>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
