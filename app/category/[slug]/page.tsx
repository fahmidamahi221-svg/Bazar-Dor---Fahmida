
"use client";

import { useEffect, useState } from "react";
import ProductGrid from "@/components/ProductGrid";
import CategoryHeader from "@/components/CategoryHeader";
import SortDropdown, { SortValue } from "@/components/SortDropdown";
import Link from "next/link";

// English / Banglish product name থেকে বাংলা নাম
const PRODUCT_NAME_BN: Record<string, string> = {
  "nasir chal (miniket)": "নাসির চাল (মিনিকেট)",
  "nazirshail chal (best)": "নাজিরশাইল চাল (সেরা)",
  "miniket chal": "মিনিকেট চাল",
  "br 28 chal": "ব্রি ২৮ চাল",
  "bi 28 chal": "ব্রি ২৮ চাল",
  "bri 28 chal": "ব্রি ২৮ চাল",
  "polao chal (chinigura)": "পোলাও চাল (চিনিগুঁড়া)",
  "polao chal (chiniguramoti)": "পোলাও চাল (চিনিগুঁড়ামতি)",
  "chinigura rice": "চিনিগুঁড়া চাল",
  "miniket rice": "মিনিকেট চাল",
  "nazirshail rice": "নাজিরশাইল চাল",
};

// বাংলা নাম নির্ধারণ
function getBanglaProductName(name: string): string {
  const normalizedName = name.trim().toLowerCase();

  // Mapping-এ নাম থাকলে বাংলা নাম দেখাবে
  if (PRODUCT_NAME_BN[normalizedName]) {
    return PRODUCT_NAME_BN[normalizedName];
  }

  // নাম আগে থেকেই বাংলায় থাকলে সেটি রাখবে
  if (!/[a-zA-Z]/.test(name)) {
    return name;
  }

  // অজানা English নামের fallback
  return "অন্যান্য পণ্য";
}

export default function CategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const categorySlug = params.slug;

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortOption, setSortOption] = useState<SortValue>("default");

  useEffect(() => {
    if (!categorySlug) return;

    setLoading(true);

    fetch(`/api/products?category=${encodeURIComponent(categorySlug)}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Product loading failed");
        }
        return res.json();
      })
      .then((data) => {
        const rawList = Array.isArray(data)
          ? data
          : data.products || data.data || [];

        const formatted = rawList.map((item: any) => {
          const rawProductName =
            item.name ||
            item.title ||
            item.productName ||
            "নামহীন পণ্য";

          // Product name বাংলায় convert
          const productName = getBanglaProductName(rawProductName);

          const productId = item._id || item.id || item.slug;

          return {
            ...item,

            // Original product ID ঠিক রাখা
            id: productId ? String(productId) : "",

            name: productName,

            unit: item.unit || item.measure || "প্রতি কেজি",

            current_price: Number(
              item.current_price ??
              item.todayPrice ??
              item.currentPrice ??
              item.offerPrice ??
              item.price ?? 0
            ),

            change: Number(
              item.change ??
              item.percentageChange ??
              item.priceChange ?? 0
            ),

            emoji: item.emoji || item.icon || "🍚",
          };
        });

        setProducts(formatted);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching category products:", err);
        setProducts([]);
        setLoading(false);
      });
  }, [categorySlug]);

  // Product sorting
  const sortedProducts = [...products].sort((a, b) => {
    if (sortOption === "lowToHigh") {
      return (a.current_price || 0) - (b.current_price || 0);
    }

    if (sortOption === "highToLow") {
      return (b.current_price || 0) - (a.current_price || 0);
    }

    return 0;
  });

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500 font-medium">
        লোড হচ্ছে...
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Category Header */}
      <CategoryHeader
        title={categorySlug.toUpperCase()}
        count={products.length}
      />

      {/* Sorting */}
      <div className="flex justify-end bg-white p-3 rounded-xl border border-gray-100">
        <SortDropdown
          value={sortOption}
          onChange={setSortOption}
        />
      </div>

      {/* Product Grid */}
      {sortedProducts.length > 0 ? (
        <ProductGrid products={sortedProducts} />
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">

          <h2 className="text-xl font-bold text-gray-700">
            এই ক্যাটাগরিতে কোনো পণ্য পাওয়া যায়নি
          </h2>

          <Link
            href="/"
            className="btn bg-emerald-600 hover:bg-emerald-700 text-white mt-4 border-none inline-block px-6 py-2 rounded-xl"
          >
            হোম পেজে ফিরে যান
          </Link>

        </div>
      )}

    </div>
  );
}
