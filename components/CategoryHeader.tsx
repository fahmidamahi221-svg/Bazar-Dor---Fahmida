
import { toBanglaNumber } from "@/lib/utils";

const CATEGORY_NAMES: Record<string, string> = {
  chal: "চাল",
  dal: "ডাল",
  tel: "তেল",
  sobji: "সবজি",
  sabji: "সবজি",
  mach: "মাছ",
  mangsho: "মাংস",
  "dim-dudh": "ডিম-দুধ",
  moshla: "মসলা",
};

export default function CategoryHeader({
  title,
  count,
  emoji = "🌾",
}: {
  title: string;
  count: number;
  emoji?: string;
}) {
  const banglaTitle =
    CATEGORY_NAMES[title.trim().toLowerCase()] || title;

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center gap-4">
      <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-3xl">
        {emoji}
      </div>

      <div>
        <h1 className="text-2xl font-black text-gray-900">
          {banglaTitle}
        </h1>

        <p className="text-xs text-gray-500 mt-1">
          {toBanglaNumber(count)}টি পণ্যের আজকের দাম ও পরিবর্তন
        </p>
      </div>
    </div>
  );
}
