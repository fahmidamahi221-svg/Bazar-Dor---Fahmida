"use client";

import { useSession, signOut } from "@/lib/auth-client";
import Link from "next/link";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const { data: session } = useSession();

  if (!session) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src={
              session.user?.image ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                session.user?.name || "User"
              )}`
            }
            alt={session.user?.name || "User"}
            className="w-16 h-16 rounded-full border border-emerald-500"
          />
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              {session.user?.name}
            </h1>
            <p className="text-sm text-gray-500">{session.user?.email}</p>
          </div>
        </div>
        <button
          onClick={async () => {
            await signOut();
            toast.success("সাইন আউট সফল হয়েছে");
          }}
          className="btn btn-outline btn-sm text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
        >
          সাইন আউট
        </button>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
        <h2 className="font-bold text-gray-800">তথ্য</h2>
        <div>
          <label className="text-xs text-gray-400 block mb-1">নাম</label>
          <input
            type="text"
            readOnly
            value={session.user?.name || ""}
            className="input input-bordered w-full rounded-xl bg-gray-50"
          />
        </div>
        <Link
          href="/profile/update"
          className="btn bg-emerald-600 hover:bg-emerald-700 text-white w-full rounded-xl border-none"
        >
          তথ্য আপডেট করুন
        </Link>
      </div>
    </div>
  );
}