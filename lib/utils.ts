import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ইংরেজি সংখ্যাকে বাংলায় রূপান্তর করার সেফ ফাংশন
export function toBanglaNumber(num: number | string | undefined | null): string {
  if (num === undefined || num === null || isNaN(Number(num))) return "০";
  
  const englishDigits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

  const numStr = Number(num).toString();
  return numStr.replace(
    /[0-9]/g,
    (match) => banglaDigits[englishDigits.indexOf(match)]
  );
}

// দাম ফরম্যাট করার জন্য একদম সেফ ফাংশন
export function formatPrice(amount: number | string | undefined | null): string {
  if (amount === undefined || amount === null) return "০ টাকা";
  
  const parsed = Number(amount);
  if (isNaN(parsed)) return "০ টাকা";

  const formattedNumber = parsed.toLocaleString("en-IN");
  return `${toBanglaNumber(formattedNumber)} টাকা`;
}