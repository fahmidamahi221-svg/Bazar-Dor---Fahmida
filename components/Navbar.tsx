"use client";

import Link from "next/link";
import { useSession, signOut } from "@/lib/auth-client";
import CategoryNav from "./CategoryNav";
import toast from "react-hot-toast";

export default function Navbar() {
  const { data: session } = useSession();

  const handleSignOut = async () => {
    await signOut();
    toast.success("সফলভাবে সাইন আউট হয়েছেন");
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
            🛒
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-gray-900 leading-none">
              বাজার দর
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              মঙ্গলবার, ৬ অক্টোবর, ২০২৬
            </p>
          </div>
        </Link>

        <div>
          {session?.user ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full border border-emerald-500">
                  <img
                    src={
                      session.user.image ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        session.user.name || "User"
                      )}`
                    }
                    alt={session.user.name || "User"}
                  />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-lg bg-white rounded-box w-52 border border-gray-100"
              >
                <li className="px-3 py-2 border-b border-gray-100">
                  <p className="font-bold text-gray-800">{session.user.name}</p>
                  <p className="text-xs text-gray-500">{session.user.email}</p>
                </li>
                <li>
                  <Link href="/profile">আমার প্রোফাইল</Link>
                </li>
                <li>
                  <button onClick={handleSignOut} className="text-red-600">
                    সাইন আউট
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/signin"
                className="btn btn-ghost btn-sm text-gray-700 hover:text-emerald-600"
              >
                সাইন ইন
              </Link>
              <Link
                href="/signup"
                className="btn btn-sm bg-emerald-600 hover:bg-emerald-700 text-white border-none"
              >
                সাইন আপ
              </Link>
            </div>
          )}
        </div>
      </div>

      <CategoryNav />
    </header>
  );
}