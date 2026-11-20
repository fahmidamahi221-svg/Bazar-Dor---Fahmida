import Image from "next/image";

export default function HeroBanner() {
  return (
    <div className="bg-white rounded-3xl p-6 md:p-10 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="space-y-4 max-w-xl">
        <span className="bg-emerald-50 text-emerald-700 text-xs px-3 py-1 rounded-full font-bold">
          মঙ্গলবার, ৬ অক্টোবর, ২০২৬
        </span>
        <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 leading-tight">
          আজকের বাজারের দাম এক নজরে
        </h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক বিস্তারিত, গড়, সর্বনিম্ন-সর্বোচ্চ এবং দামের পরিবর্তন এক জায়গায়।
        </p>
        <a
          href="#সব-পণ্য"
          className="btn bg-emerald-600 hover:bg-emerald-700 text-white border-none rounded-xl px-6"
        >
          সব পণ্য দেখুন
        </a>
      </div>

      <div className="w-48 md:w-64">
        <Image
          src="/bazar-hero.png"
          alt="Bazar Basket"
          width={250}
          height={250}
          priority
          className="w-full h-auto object-contain"
        />
      </div>
    </div>
  );
}