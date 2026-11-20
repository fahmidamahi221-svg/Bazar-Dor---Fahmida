"use client";

import { ChevronDown } from "lucide-react";

export type SortValue = "default" | "lowToHigh" | "highToLow";

export default function SortDropdown({
  value,
  onChange,
}: {
  value: SortValue;
  onChange: (val: SortValue) => void;
}) {
  return (
    <div className="relative inline-flex items-center gap-2">
      <span className="text-xs text-gray-500 font-medium">সাজান:</span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as SortValue)}
          className="appearance-none bg-gray-50 border border-gray-200 text-gray-700 text-xs rounded-lg pl-3 pr-8 py-1.5 focus:outline-none focus:border-emerald-500 font-medium cursor-pointer"
        >
          <option value="default">ডিফল্ট</option>
          <option value="lowToHigh">দাম: কম থেকে বেশি</option>
          <option value="highToLow">দাম: বেশি থেকে কম</option>
        </select>
        <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
    </div>
  );
}