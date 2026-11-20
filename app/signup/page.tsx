"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("পাসওয়ার্ড দুটি মেলেনি!");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await authClient.signUp.email({
        name,
        email,
        password,
      });

      if (res?.error) {
        setError(res.error.message || "অ্যাকাউন্ট তৈরি করতে সমস্যা হয়েছে");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err: any) {
      setError("অ্যাকাউন্ট তৈরি করা ব্যর্থ হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialSignIn = async (provider: "google" | "github") => {
    try {
      await authClient.signIn.social({
        provider,
        callbackURL: "/",
      });
    } catch (err) {
      setError(
        `${provider === "google" ? "Google" : "GitHub"} কনফিগারেশন সেটআপ করা প্রয়োজন। দয়া করে ইমেইল দিয়ে রেজিস্টার করুন।`
      );
    }
  };

  return (
    <div className="min-h-[85vh] flex flex-col justify-center items-center py-10 px-4">
      {/* Top Header Text */}
      <div className="text-center space-y-1.5 mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900">
          অ্যাকাউন্ট তৈরি করুন
        </h1>
        <p className="text-xs text-gray-500 font-medium">
          বিনা খরচে সাইন আপ করে সব বিস্তারিত দাম দেখুন।
        </p>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm w-full max-w-md space-y-4">
        {error && (
          <div className="bg-red-50 text-red-600 text-xs p-3 rounded-xl text-center font-medium leading-relaxed">
            {error}
          </div>
        )}

        <form onSubmit={handleSignUp} className="space-y-3.5">
          <div className="space-y-1 text-left">
            <label className="text-xs font-semibold text-gray-700 block">
              নাম
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="যেমন: রহিম উদ্দিন"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
            />
          </div>

          <div className="space-y-1 text-left">
            <label className="text-xs font-semibold text-gray-700 block">
              ইমেইল
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
            />
          </div>

          <div className="space-y-1 text-left">
            <label className="text-xs font-semibold text-gray-700 block">
              পাসওয়ার্ড
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="কমপক্ষে ৮ অক্ষর"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
            />
          </div>

          <div className="space-y-1 text-left">
            <label className="text-xs font-semibold text-gray-700 block">
              পাসওয়ার্ড নিশ্চিত করুন
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="আবার লিখুন"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#00873e] hover:bg-[#007032] text-white font-bold py-3 rounded-xl text-sm transition-all shadow-sm disabled:opacity-50 mt-1"
          >
            {loading ? "অ্যাকাউন্ট তৈরি হচ্ছে..." : "অ্যাকাউন্ট তৈরি করুন"}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center my-3">
          <div className="border-t border-gray-200 w-full"></div>
          <span className="bg-white px-3 text-xs text-gray-400 font-medium absolute">
            অথবা
          </span>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleSocialSignIn("google")}
            type="button"
            className="flex items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs font-bold py-2.5 px-3 rounded-xl transition-all"
          >
            <span className="text-sm">🌐</span>
            <span>Google দিয়ে চালিয়ে যান</span>
          </button>

          <button
            onClick={() => handleSocialSignIn("github")}
            type="button"
            className="flex items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs font-bold py-2.5 px-3 rounded-xl transition-all"
          >
            <span className="text-sm">💻</span>
            <span>GitHub দিয়ে চালিয়ে যান</span>
          </button>
        </div>

        {/* Switch Link */}
        <div className="text-center pt-2">
          <p className="text-xs text-gray-500">
            অ্যাকাউন্ট আছে?{" "}
            <Link
              href="/signin"
              className="text-[#00873e] font-bold hover:underline"
            >
              সাইন ইন করুন
            </Link>
          </p>
        </div>
      </div>

      {/* Back to Home */}
      <Link
        href="/"
        className="text-xs text-gray-400 hover:text-gray-600 mt-6 block font-medium transition-colors"
      >
        ← হোম পেজে ফিরে যান
      </Link>
    </div>
  );
}