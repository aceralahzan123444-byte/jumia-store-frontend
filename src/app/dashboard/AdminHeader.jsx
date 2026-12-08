import { Search } from "lucide-react";
import React from "react";

export default function AdminHeader({
  activeTab,
  user,
  searchTerm,
  setSearchTerm,
}) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 px-6 rounded-2xl border border-slate-100 shadow-xs">
      <div className="">
        <h1 className="text-xl font-bold text-slate-900 capitalize">
          {activeTab === "overview" ? "Dashboard Overview" : activeTab}
        </h1>
        <p className="text-xs text-slate-400">Welcome back, {user.username}</p>
      </div>

      <div className="flex sm:flex-row flex-col gap-4 items-center justify-center">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search stock, order..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 bg-[#f8f9fb] border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#ff8716] w-48 sm:w-64"
          />
        </div>

        <div className="flex flex-row items-center justify-center gap-2.5 p-2 border-[1px] border-gray-300 rounded-xl bg-gradient-to-r from-yellow-100/30 to-orange-500">
          <div className="sm:w-9 sm:h-9 sm:text-lg text-xs w-7 h-7 rounded-full bg-orange-100 text-[#ff8716] font-bold flex items-center justify-center uppercase">
            {user.username?.[0] || "A"}
          </div>
          <div className="block text-left flex sm:flex-col flex-row justify-center gap-2 p-2 border-l border-gray-500 ">
            <p className="sm:text-md text-xs font-bold text-slate-800">
              {user.username}
            </p>
            <p className="sm:text-md text-xs text-black font-bold">
              Admin
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
