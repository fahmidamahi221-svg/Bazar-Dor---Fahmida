import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 my-10">
      <h1 className="text-6xl font-black text-emerald-600">৪০৪</h1>
      <h2 className="text-2xl font-bold text-gray-800 mt-4">
        পেজটি পাওয়া যায়নি
      </h2>
      <p className="text-sm text-gray-500 mt-2 mb-6">
        আপনি যে পেজটি খুঁজছেন তা বিদ্যমান নেই বা স্থানান্তরিত হয়েছে।
      </p>
      <Link
        href="/"
        className="btn bg-emerald-600 hover:bg-emerald-700 text-white border-none rounded-xl px-6"
      >
        হোম পেজে ফিরে যান
      </Link>
    </div>
  );
}