"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const categories = [
  { slug: "chal", label: "চাল", emoji: "🍚" },
  { slug: "dal", label: "ডাল", emoji: "🫘" },
  { slug: "tel", label: "তেল", emoji: "🫙" },
  { slug: "sobji", label: "সবজি", emoji: "🥬" },
  { slug: "mach", label: "মাছ", emoji: "🐟" },
  { slug: "mangsho", label: "মাংস", emoji: "🍗" },
  { slug: "dim-dudh", label: "ডিম-দুধ", emoji: "🥛" },
  { slug: "moshla", label: "মসলা", emoji: "🌶️" },
];

export default function CategoryNav() {
  const pathname = usePathname();

  return (
    <div className="border-t border-gray-100 bg-white">
      <div className="max-w-6xl mx-auto px-4 overflow-x-auto">
        <div className="flex items-center gap-2 py-2 min-w-max text-sm">
          {categories.map((cat) => {
            const isActive = pathname === `/category/${cat.slug}`;
            return (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
                  isActive
                    ? "bg-emerald-600 text-white font-semibold"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}