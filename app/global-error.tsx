"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body className="bg-[#f4f7f4] min-h-screen flex items-center justify-center p-4">
        <div className="text-center bg-white p-8 rounded-2xl border border-gray-100 shadow-sm max-w-md w-full">
          <h2 className="text-2xl font-bold text-red-600">কিছু ভুল হয়েছে!</h2>
          <p className="text-xs text-gray-500 my-4">
            অ্যাপ্লিকেশনটি লোড করতে কোনো সমস্যা হয়েছে।
          </p>
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => reset()}
              className="btn btn-sm bg-emerald-600 text-white rounded-lg border-none"
            >
              আবার চেষ্টা করুন
            </button>
            <Link href="/" className="btn btn-sm btn-ghost rounded-lg">
              হোম পেজে ফিরে যান
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}