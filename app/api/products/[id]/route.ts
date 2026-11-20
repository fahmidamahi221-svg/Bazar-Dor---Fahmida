
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/db";

// আগের বাজারের তালিকা
const EXACT_MARKETS = [
  { market: "মাঠ বাজার", division: "ময়মনসিংহ" },
  { market: "সদর বাজার", division: "রাজশাহী" },
  { market: "রাজাবাজার", division: "খুলনা" },
  { market: "বাসটার্মিনাল বাজার", division: "রাজশাহী" },
  { market: "গৌর বাজার", division: "ময়মনসিংহ" },
  { market: "আন্দরকিল্লা বাজার", division: "চট্টগ্রাম" },
  { market: "তবলাঘাট বাজার", division: "খুলনা" },
  { market: "চৌরস্তা বাজার", division: "সিলেট" },
  { market: "গ্রীন মার্কেট, মিরপুর", division: "ঢাকা" },
  { market: "চৌহট্টাম বাজার", division: "চট্টগ্রাম" },
  { market: "আম্বরখানা", division: "সিলেট" },
  { market: "কারওয়ান বাজার", division: "ঢাকা" },
];

// পণ্যের নাম অনুযায়ী icon
function getProductIcon(name: string): string {
  const n = name.toLowerCase();

  if (n.includes("মরিচ") || n.includes("ঝাল") || n.includes("chili")) return "🌶️";
  if (n.includes("চাল") || n.includes("rice")) return "🍚";
  if (n.includes("ডাল") || n.includes("dal") || n.includes("lentil")) return "🫘";
  if (n.includes("তেল") || n.includes("oil")) return "🛢️";
  if (n.includes("মাছ") || n.includes("fish") || n.includes("shrimp")) return "🐟";
  if (n.includes("পেঁয়াজ") || n.includes("onion") || n.includes("garlic")) return "🧅";
  if (n.includes("আলু") || n.includes("potato")) return "🥔";
  if (n.includes("ডিম") || n.includes("egg")) return "🥚";
  if (n.includes("মুরগি") || n.includes("chicken")) return "🍗";

  return "🍚";
}

// ইংরেজি পণ্যের নাম বাংলায় রূপান্তর
function getProductNameBangla(name: string): string {
  const productNames: Record<string, string> = {
    "rice": "চাল",
    "miniket rice": "মিনিকেট চাল",
    "miniket": "মিনিকেট চাল",
    "najirshail rice": "নাজিরশাইল চাল",
    "najirshail": "নাজিরশাইল চাল",
    "brri 28 rice": "ব্রি ২৮ চাল",
    "brri-28 rice": "ব্রি ২৮ চাল",
    "brri dhan 28": "ব্রি ২৮ চাল",
    "brri 29 rice": "ব্রি ২৯ চাল",
    "batam rice": "বাটাম সাইজ চাল",
    "masoor dal": "মসুর ডাল",
    "masur dal": "মসুর ডাল",
    "lentil": "মসুর ডাল",
    "red lentil": "মসুর ডাল",
    "soybean oil": "সয়াবিন তেল",
    "soyabean oil": "সয়াবিন তেল",
    "mustard oil": "সরিষার তেল",
    "potato": "আলু",
    "deshi potato": "দেশি আলু",
    "new potato": "নতুন আলু",
    "onion": "পেঁয়াজ",
    "local onion": "দেশি পেঁয়াজ",
    "garlic": "রসুন",
    "eggplant": "বেগুন",
    "brinjal": "বেগুন",
    "green chili": "কাঁচা মরিচ",
    "chili": "মরিচ",
    "chilli": "মরিচ",
    "rohu fish": "রুই মাছ",
    "rohu": "রুই মাছ",
    "hilsa fish": "ইলিশ মাছ",
    "hilsa": "ইলিশ মাছ",
    "shrimp": "চিংড়ি মাছ",
    "prawn": "চিংড়ি মাছ",
    "chingri": "চিংড়ি মাছ",
    "broiler chicken": "ব্রয়লার মুরগি",
    "chicken": "মুরগি",
    "beef": "গরুর মাংস",
    "beef meat": "গরুর মাংস",
    "mutton": "খাসির মাংস",
    "egg": "মুরগির ডিম",
    "eggs": "মুরগির ডিম",
    "chicken egg": "মুরগির ডিম",
    "milk": "দুধ",
    "cow milk": "গরুর দুধ",
    "turmeric powder": "হলুদ গুঁড়া",
    "turmeric": "হলুদ",
    "cumin": "জিরা",
    "cumin powder": "জিরা গুঁড়া",
    "sugar": "চিনি",
    "salt": "লবণ",
    "flour": "ময়দা",
    "wheat flour": "আটা",
    "atta": "আটা",
    "banana": "কলা",
    "tomato": "টমেটো",
    "cucumber": "শসা",
    "carrot": "গাজর",
    "cabbage": "বাঁধাকপি",
    "cauliflower": "ফুলকপি",
    "pumpkin": "মিষ্টি কুমড়া",
    "papaya": "পেঁপে",
    "lemon": "লেবু",
    "ginger": "আদা",
    "green pea": "মটরশুঁটি",
    "pea": "মটরশুঁটি",
  };

  const normalizedName = name.trim().toLowerCase().replace(/\s+/g, " ");

  return productNames[normalizedName] || name;
}

// Category বাংলায় রূপান্তর
function getCategoryBangla(category: string): string {
  const categories: Record<string, string> = {
    chal: "চাল",
    rice: "চাল",
    dal: "ডাল",
    lentil: "ডাল",
    tel: "তেল",
    oil: "তেল",
    sobji: "সবজি",
    vegetable: "সবজি",
    vegetables: "সবজি",
    mach: "মাছ",
    fish: "মাছ",
    mansh: "মাংস",
    mangsho: "মাংস",
    meat: "মাংস",
    "dim-dudh": "ডিম ও দুধ",
    "egg-milk": "ডিম ও দুধ",
    moshla: "মসলা",
    spice: "মসলা",
    spices: "মসলা",
  };

  const key = (category || "").trim().toLowerCase();

  return categories[key] || category || "অন্যান্য";
}

// Unit বাংলায় রূপান্তর
function getUnitBangla(unit: string): string {
  const units: Record<string, string> = {
    kg: "প্রতি কেজি",
    kilogram: "প্রতি কেজি",
    kilograms: "প্রতি কেজি",
    "per kg": "প্রতি কেজি",
    "per kilogram": "প্রতি কেজি",
    "proti kg": "প্রতি কেজি",
    liter: "প্রতি লিটার",
    litre: "প্রতি লিটার",
    liters: "প্রতি লিটার",
    litres: "প্রতি লিটার",
    "per liter": "প্রতি লিটার",
    "per litre": "প্রতি লিটার",
    piece: "প্রতি পিস",
    pcs: "প্রতি পিস",
    pieces: "প্রতি পিস",
    dozen: "প্রতি ডজন",
    hali: "প্রতি হালি",
  };

  const key = (unit || "").trim().toLowerCase();

  return units[key] || unit || "প্রতি কেজি";
}

// বাজারের নাম বাংলায় রূপান্তর
function getMarketNameBangla(name: string): string {
  const marketNames: Record<string, string> = {
    "town bazar": "টাউন বাজার",
    "town bazaar": "টাউন বাজার",
    "sadar bazar": "সদর বাজার",
    "sadar bazaar": "সদর বাজার",
    "karwan bazar": "কারওয়ান বাজার",
    "karwan bazaar": "কারওয়ান বাজার",
    "kawran bazar": "কারওয়ান বাজার",
    "andarkilla bazar": "আন্দরকিল্লা বাজার",
    "andarkilla bazaar": "আন্দরকিল্লা বাজার",
    "central bazar": "সেন্ট্রাল বাজার",
    "central market": "সেন্ট্রাল বাজার",
    "green market": "গ্রীন মার্কেট",
    "kachabazar": "কাঁচাবাজার",
    "kacha bazar": "কাঁচাবাজার",
    "ambarkhana": "আম্বরখানা",
    "rajabazar": "রাজাবাজার",
    "raja bazar": "রাজাবাজার",
  };

  const key = (name || "").trim().toLowerCase();

  return marketNames[key] || name || "অজানা বাজার";
}

// বিভাগের নাম বাংলায় রূপান্তর
function getDivisionBangla(division: string): string {
  const divisions: Record<string, string> = {
    dhaka: "ঢাকা",
    chittagong: "চট্টগ্রাম",
    chattogram: "চট্টগ্রাম",
    rajshahi: "রাজশাহী",
    khulna: "খুলনা",
    sylhet: "সিলেট",
    barisal: "বরিশাল",
    barishal: "বরিশাল",
    rangpur: "রংপুর",
    mymensingh: "ময়মনসিংহ",
  };

  const key = (division || "").trim().toLowerCase();

  return divisions[key] || division || "অজানা বিভাগ";
}

// Product Details API
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // MongoDB ID যাচাই
    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid product ID" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db();

    // MongoDB থেকে সঠিক পণ্য আনা
    const product = await db.collection("products").findOne({
      _id: new ObjectId(id),
    });

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    const originalName = product.name || "নামহীন পণ্য";
    const banglaName = getProductNameBangla(originalName);

    const todayPrice = Number(
      product.current_price ??
      product.avg_price ??
      product.price ??
      0
    );

    // Database থেকে বাজারের তথ্য নেওয়া
    const savedMarkets =
      product.bazaar_prices ||
      product.markets ||
      product.market_prices ||
      [];

    let markets = Array.isArray(savedMarkets)
      ? savedMarkets.map((item: any) => ({
          market: getMarketNameBangla(
            item.bazaar_name ||
            item.market ||
            item.market_name ||
            ""
          ),

          division: getDivisionBangla(item.division || ""),

          minPrice: Number(
            item.min_price ?? item.minPrice ?? 0
          ),

          maxPrice: Number(
            item.max_price ?? item.maxPrice ?? 0
          ),

          avgPrice: Number(
            item.avg_price ?? item.avgPrice ?? 0
          ),
        }))
      : [];

    // বাজারের তথ্য না থাকলে আগের মতো demo market তৈরি
    // এগুলো প্রদর্শনীমূলক আনুমানিক দাম, যাচাইকৃত বাজারদর নয়।
    if (markets.length === 0 && todayPrice > 0) {
      markets = EXACT_MARKETS.map((item, index) => {
        const variation = (index % 7) - 3;

        const min = Math.max(
          1,
          Math.round(todayPrice + variation - 2)
        );

        const max = min + 5 + (index % 4);

        return {
          market: item.market,
          division: item.division,
          minPrice: min,
          maxPrice: max,
          avgPrice: Math.round((min + max) / 2),
        };
      });
    }

    // সর্বনিম্ন ও সর্বোচ্চ দাম
    const marketMins = markets
      .map((m: any) => m.minPrice)
      .filter((p: number) => p > 0);

    const marketMaxs = markets
      .map((m: any) => m.maxPrice)
      .filter((p: number) => p > 0);

    const minPrice = Number(
      product.min_price ??
      (marketMins.length ? Math.min(...marketMins) : todayPrice)
    );

    const maxPrice = Number(
      product.max_price ??
      (marketMaxs.length ? Math.max(...marketMaxs) : todayPrice)
    );

    const avgPrice = Number(
      product.avg_price ?? todayPrice
    );

    // Final Product Details
    const productDetail = {
      id: product._id.toString(),

      name: banglaName,

      category: getCategoryBangla(product.category),

      unit: getUnitBangla(product.unit),

      icon:
        product.emoji ||
        product.icon ||
        getProductIcon(originalName),

      todayPrice,

      priceChange: Number(
        product.change ?? product.priceChange ?? 0
      ),

      minPrice,
      maxPrice,
      avgPrice,

      markets,
    };

    return NextResponse.json(productDetail);

  } catch (error) {
    console.error("Product Details API Error:", error);

    return NextResponse.json(
      { error: "Failed to fetch product details" },
      { status: 500 }
    );
  }
}
