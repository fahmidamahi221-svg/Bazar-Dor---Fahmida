"use client";

import React, { useEffect, useState } from "react";
import { toBanglaNumber } from "@/lib/utils";

export default function PriceTicker() {
  const [tickerItems, setTickerItems] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        const rawList = Array.isArray(data) ? data : data.products || data.data || [];
        if (rawList.length > 0) {
          setTickerItems(rawList);
        }
      })
      .catch((err) => console.error("Ticker fetch error:", err));
  }, []);

  const displayItems = tickerItems.length > 0 ? tickerItems : [
    { name: "রূপচন্দ চাল", current_price: 714, unit: "কেজি", change: 2.4 },
    { name: "মিনিকেট চাল", current_price: 69, unit: "কেজি", change: -1.9 },
    { name: "বাটাম সাইজ চাল", current_price: 66, unit: "কেজি", change: 0.5 },
    { name: "মসুর ডাল", current_price: 142, unit: "কেজি", change: 2.1 },
    { name: "পোলাও চাল", current_price: 150, unit: "কেজি", change: -1.4 },
    { name: "আমান চাল", current_price: 65, unit: "কেজি", change: 1.2 }
  ];

  return (
    <div className="bg-[#f2f7f4] border-b border-gray-200 overflow-hidden whitespace-nowrap py-2 text-xs text-gray-700 w-full flex items-center">
      <div className="flex animate-marquee whitespace-nowrap">
        {displayItems.concat(displayItems).map((item, index) => {
          const changeVal = Number(item.change || 0);
          const isUp = changeVal >= 0;
          return (
            <div key={index} className="flex items-center space-x-2 px-4 shrink-0">
              <span className="font-semibold text-gray-800">{item.name || item.title}</span>
              <span className="text-gray-600">
                {toBanglaNumber(item.current_price || item.price || 0)} টাকা/{item.unit || "কেজি"}
              </span>
              <span className={`font-bold flex items-center gap-0.5 ${isUp ? "text-red-600" : "text-emerald-600"}`}>
                <span>{isUp ? "▲" : "▼"}</span>
                <span>{toBanglaNumber(Math.abs(changeVal))}%</span>
              </span>
              <span className="text-gray-300 ml-3">|</span>
            </div>
          );
        })}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 100s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}