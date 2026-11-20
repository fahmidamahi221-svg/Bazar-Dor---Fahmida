import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import PriceTicker from "@/components/PriceTicker";
import Footer from "@/components/Footer";

export const metadata = {
  title: "বাজার দর (Bazar Dor - Fahmida) — নিত্যপ্রয়োজনীয় পণ্যের দাম এক নজরে",
  description: "বাংলাদেশের নিত্যপ্রয়োজনীয় পণ্যের সঠিক ও হালনাগাদ বাজার দর।",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn" data-theme="light">
      <body className="bg-[#f4f7f4] text-slate-800 antialiased min-h-screen flex flex-col justify-between">
        <Toaster position="top-right" />
        
        {/* নেভবার এবং ঠিক তার নিচে মুভিং প্রাইস টিকার */}
        <div className="flex-1">
          <Navbar />
          <PriceTicker />
          <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
        </div>

        <Footer />
      </body>
    </html>
  );
}