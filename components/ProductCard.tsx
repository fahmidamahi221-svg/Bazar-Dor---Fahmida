
import Link from "next/link";
import { toBanglaNumber, formatPrice } from "@/lib/utils";

export interface ProductProps {
  id?: number | string;
  _id?: string;
  name?: string;
  title?: string;
  productName?: string;
  unit?: string;
  measure?: string;
  current_price?: number;
  price?: number;
  todayPrice?: number;
  offerPrice?: number;
  currentPrice?: number;
  rate?: number;
  change?: number;
  percentageChange?: number;
  priceChange?: number;
  changePercentage?: number;
  emoji?: string;
  icon?: string;
  slug?: string;
}

// English product name বাংলায়
const PRODUCT_NAMES_BN: Record<string, string> = {
  "nasir chal (miniket)": "নাসির চাল (মিনিকেট)",
  "nasir chal": "নাসির চাল",
  "miniket chal": "মিনিকেট চাল",
  "miniket rice": "মিনিকেট চাল",
  "nazirshail chal": "নাজিরশাইল চাল",
  "nazirshail rice": "নাজিরশাইল চাল",
  "br 28 chal": "ব্রি ২৮ চাল",
  "bi 28 chal": "ব্রি ২৮ চাল",
  "polao chal": "পোলাও চাল",
  "chinigura rice": "চিনিগুঁড়া চাল",
  "masoor dal": "মসুর ডাল",
  "mosur dal": "মসুর ডাল",
  "soybean oil": "সয়াবিন তেল",
  "mustard oil": "সরিষার তেল",
  "onion": "পেঁয়াজ",
  "potato": "আলু",
  "tomato": "টমেটো",
  "green chili": "কাঁচা মরিচ",
  "fish": "মাছ",
  "beef": "গরুর মাংস",
  "chicken": "মুরগির মাংস",
  "egg": "ডিম",
  "milk": "দুধ",
};

// Product name বাংলায় convert
function getBanglaName(name: string): string {
  const key = name.trim().toLowerCase();

  if (PRODUCT_NAMES_BN[key]) {
    return PRODUCT_NAMES_BN[key];
  }

  // আগে থেকেই বাংলা হলে অপরিবর্তিত রাখবে
  if (!/[a-zA-Z]/.test(name)) {
    return name;
  }

  return "অন্যান্য পণ্য";
}

// Unit বাংলায় convert
function getBanglaUnit(unit: string): string {
  const key = unit.trim().toLowerCase();

  const units: Record<string, string> = {
    "proti kg": "প্রতি কেজি",
    "per kg": "প্রতি কেজি",
    "kg": "প্রতি কেজি",
    "kilogram": "প্রতি কেজি",
    "kgs": "প্রতি কেজি",

    "proti liter": "প্রতি লিটার",
    "per liter": "প্রতি লিটার",
    "liter": "প্রতি লিটার",
    "litre": "প্রতি লিটার",
    "l": "প্রতি লিটার",

    "proti piece": "প্রতি পিস",
    "per piece": "প্রতি পিস",
    "piece": "প্রতি পিস",
    "pcs": "প্রতি পিস",

    "proti dozen": "প্রতি ডজন",
    "dozen": "প্রতি ডজন",
  };

  return units[key] || unit;
}

export default function ProductCard({
  product,
}: {
  product: ProductProps;
}) {
  if (!product) return null;

  const rawName =
    product.name ||
    product.title ||
    product.productName ||
    "পণ্যের নাম";

  const name = getBanglaName(rawName);

  const rawUnit =
    product.unit || product.measure || "প্রতি কেজি";

  const unit = getBanglaUnit(rawUnit);

  const emoji = product.emoji || product.icon || "🍚";

  const price = Number(
    product.current_price ??
      product.todayPrice ??
      product.currentPrice ??
      product.offerPrice ??
      product.price ??
      product.rate ??
      0
  );

  const changeValue = Number(
    product.change ??
      product.percentageChange ??
      product.priceChange ??
      product.changePercentage ??
      0
  );

  const isUp = changeValue > 0;
  const isDown = changeValue < 0;

  const productId =
    product._id ||
    product.id ||
    product.slug ||
    encodeURIComponent(name);

  return (
    <Link
      href={`/product/${productId}`}
      className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
    >
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
          {emoji}
        </div>

        <div>
          <h3 className="font-bold text-gray-800 text-base leading-snug">
            {name}
          </h3>

          <p className="text-xs text-gray-400 mt-0.5">
            {unit}
          </p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-gray-50 flex items-end justify-between">
        <div>
          <span className="text-[11px] text-gray-400 block font-medium">
            আজকের দাম
          </span>

          <span className="font-extrabold text-gray-900 text-lg">
            {formatPrice(price)}
          </span>
        </div>

        <div
          className={`px-2 py-0.5 rounded-md text-xs font-bold flex items-center gap-1 ${
            isUp
              ? "bg-red-50 text-red-600"
              : isDown
              ? "bg-emerald-50 text-emerald-600"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          <span>
            {isUp ? "▲" : isDown ? "▼" : "—"}
          </span>

          <span>
            {toBanglaNumber(Math.abs(changeValue))}%
          </span>
        </div>
      </div>
    </Link>
  );
}
