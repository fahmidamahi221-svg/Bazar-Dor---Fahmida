import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    const client = await clientPromise;
    const db = client.db(); 

    let query = category ? { category: { $regex: new RegExp(`^${category}$`, "i") } } : {};
    let products: any[] = await db.collection("products").find(query).toArray();

    if (!products || products.length === 0) {
      const fullProductsList = [
        // চাল (Chal)
        {
          name: "বাটাম সাইজ চাল",
          unit: "প্রতি কেজি",
          current_price: 66,
          min_price: 63,
          max_price: 73,
          avg_price: 68,
          change: 0.5,
          emoji: "🍚",
          category: "chal",
          summary: "গতকালের তুলনায় আজ দাম বেড়েছে ২ টাকা",
          bazaar_prices: [
            { bazaar_name: "টাউন বাজার", division: "ময়মনসিংহ", min_price: 63, max_price: 70, avg_price: 65 },
            { bazaar_name: "সদর বাজার", division: "রাজশাহী", min_price: 64, max_price: 69, avg_price: 66 }
          ]
        },
        {
          name: "মিনিকেট চাল",
          unit: "প্রতি কেজি",
          current_price: 68,
          min_price: 65,
          max_price: 72,
          avg_price: 68.5,
          change: 4.6,
          emoji: "🍚",
          category: "chal",
          summary: "বাজারে মিনিকেট চালের সরবরাহ স্বাভাবিক রয়েছে",
          bazaar_prices: [
            { bazaar_name: "টাউন বাজার", division: "ময়মনসিংহ", min_price: 65, max_price: 71, avg_price: 68 }
          ]
        },
        {
          name: "নাজিরশাইল চাল",
          unit: "প্রতি কেজি",
          current_price: 75,
          min_price: 72,
          max_price: 80,
          avg_price: 76,
          change: 2.1,
          emoji: "🍚",
          category: "chal",
          summary: "ভালো মানের নাজিরশাইল চালের দাম সামান্য বেশি",
          bazaar_prices: [
            { bazaar_name: "কারওয়ান বাজার", division: "ঢাকা", min_price: 72, max_price: 80, avg_price: 76 }
          ]
        },

        // তেল (Tel)
        {
          name: "সয়াবিন তেল (বোতল)",
          unit: "প্রতি লিটার",
          current_price: 155,
          min_price: 150,
          max_price: 160,
          avg_price: 155,
          change: 3.3,
          emoji: "🛢️",
          category: "tel",
          summary: "কোম্পানি নির্ধারিত মূল্যে তেল বিক্রি হচ্ছে",
          bazaar_prices: [
            { bazaar_name: "সেন্ট্রাল বাজার", division: "চট্টগ্রাম", min_price: 150, max_price: 160, avg_price: 155 }
          ]
        },
        {
          name: "সরিষার তেল (খাটি)",
          unit: "প্রতি লিটার",
          current_price: 240,
          min_price: 230,
          max_price: 250,
          avg_price: 240,
          change: 2.1,
          emoji: "🍾",
          category: "tel",
          summary: "খাঁটি সরিষার তেলের দাম চড়া রয়েছে",
          bazaar_prices: [
            { bazaar_name: "টাউন বাজার", division: "ময়মনসিংহ", min_price: 230, max_price: 250, avg_price: 240 }
          ]
        },

        // ডাল (Dal)
        {
          name: "মসুর ডাল (বড় দানার)",
          unit: "প্রতি কেজি",
          current_price: 135,
          min_price: 130,
          max_price: 140,
          avg_price: 135,
          change: -3.5,
          emoji: "🫘",
          category: "dal",
          summary: "মসুর ডালের দাম স্থিতিশীল রয়েছে",
          bazaar_prices: [
            { bazaar_name: "টাউন বাজার", division: "ময়মনসিংহ", min_price: 130, max_price: 140, avg_price: 135 }
          ]
        },

        // সবজি (Sobji)
        {
          name: "আলু (দেশি)",
          unit: "প্রতি কেজি",
          current_price: 30,
          min_price: 28,
          max_price: 32,
          avg_price: 30,
          change: -6.2,
          emoji: "🥔",
          category: "sobji",
          summary: "নতুন আলু বাজারে আসায় দাম কমেছে",
          bazaar_prices: [
            { bazaar_name: "কাঁচাবাজার", division: "খুলনা", min_price: 28, max_price: 32, avg_price: 30 }
          ]
        },
        {
          name: "পেঁয়াজ (দেশি)",
          unit: "প্রতি কেজি",
          current_price: 110,
          min_price: 105,
          max_price: 115,
          avg_price: 110,
          change: 4.7,
          emoji: "🧅",
          category: "sobji",
          summary: "দেশি পেঁয়াজের দাম কেজিতে কিছুটা বেড়েছে",
          bazaar_prices: [
            { bazaar_name: "সদর বাজার", division: "রাজশাহী", min_price: 105, max_price: 115, avg_price: 110 }
          ]
        },
        {
          name: "বেগুন (গোল)",
          unit: "প্রতি কেজি",
          current_price: 60,
          min_price: 55,
          max_price: 65,
          avg_price: 60,
          change: 8.3,
          emoji: "🍆",
          category: "sobji",
          summary: "আজ বেগুনের দাম সামান্য বেড়েছে",
          bazaar_prices: [
            { bazaar_name: "টাউন বাজার", division: "ময়মনসিংহ", min_price: 55, max_price: 65, avg_price: 60 }
          ]
        },

        // মাছ (Mach)
        {
          name: "রুই মাছ",
          unit: "প্রতি কেজি",
          current_price: 380,
          min_price: 360,
          max_price: 400,
          avg_price: 380,
          change: 4.0,
          emoji: "🐟",
          category: "mach",
          summary: "বাজারে রুই মাছের সরবরাহ ভালো রয়েছে",
          bazaar_prices: [
            { bazaar_name: "সেন্ট্রাল বাজার", division: "চট্টগ্রাম", min_price: 360, max_price: 400, avg_price: 380 }
          ]
        },

        // মাংস (Mansh)
        {
          name: "ব্রয়লার মুরগি",
          unit: "প্রতি কেজি",
          current_price: 190,
          min_price: 185,
          max_price: 195,
          avg_price: 190,
          change: 2.7,
          emoji: "🍗",
          category: "mansh",
          summary: "ব্রয়লার মুরগির দাম স্বাভাবিক রয়েছে",
          bazaar_prices: [
            { bazaar_name: "সদর বাজার", division: "রাজশাহী", min_price: 185, max_price: 195, avg_price: 190 }
          ]
        },

        // ডিম-দুধ (Dim-Dudh)
        {
          name: "মুরগির ডিম (লাল)",
          unit: "প্রতি হালি",
          current_price: 56,
          min_price: 54,
          max_price: 58,
          avg_price: 56,
          change: 3.7,
          emoji: "🥚",
          category: "dim-dudh",
          summary: "হালি প্রতি ডিমের দাম সামান্য বেড়েছে",
          bazaar_prices: [
            { bazaar_name: "টাউন বাজার", division: "ময়মনসিংহ", min_price: 54, max_price: 58, avg_price: 56 }
          ]
        },

        // মশলা (Moshla)
        {
          name: "হলুদ গুঁড়া",
          unit: "প্রতি কেজি",
          current_price: 280,
          min_price: 260,
          max_price: 300,
          avg_price: 280,
          change: -1.2,
          emoji: "🟡",
          category: "moshla",
          summary: "খোলা হলুদ গুঁড়ার দাম স্থিতিশীল",
          bazaar_prices: [
            { bazaar_name: "সদর বাজার", division: "রাজশাহী", min_price: 260, max_price: 300, avg_price: 280 }
          ]
        }
      ];

      await db.collection("products").insertMany(fullProductsList as any[]);
      
      products = category 
        ? fullProductsList.filter(p => p.category.toLowerCase() === category.toLowerCase()) 
        : fullProductsList;
    }

    return NextResponse.json(products);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}