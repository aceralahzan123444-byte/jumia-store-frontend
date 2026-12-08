/* eslint-disable @next/next/no-location-assign-relative-destination */
"use client";
import Link from "next/link";
import { LogIn, UserPlus, User, LogOut } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { Skeleton } from "@mui/material";
import axios from "axios";
import { usePathname } from "next/navigation";
export default function BottomHeader() {
  const { user, loading, logoutUser } = useUser();
  const pathname = usePathname();

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/auth/logout",
        {},
        { withCredentials: true },
      );
    } catch (err) {
      console.log("Logout error:", err);
    } finally {
      logoutUser();
      window.location.href = "/";
    }
  };

  return (
    <div className="hidden lg:flex items-center justify-between container mx-auto px-3 py-2 w-full">
      <nav className="hidden lg:flex justify-between items-center text-black-500  rounded px-4 py-2 text-md font-medium gap-6">
        <Link
          href="/"
          className={`px-3 py-1.5 rounded-lg transition ${
            pathname === "/"
              ? "bg-[#ff8716] text-white"
              : "hover:text-[#ff8716]"
          }`}
        >
          Home
        </Link>
        <Link
          href="/overview"
          className={`px-3 py-1.5 rounded transition ${
            pathname === "/overview"
              ? "bg-[#ff8716] text-white"
              : "hover:text-[#ff8716]"
          }`}
        >
          Overview
        </Link>
        <Link
          href="/faq"
          className={`px-3 py-1.5 rounded transition ${
            pathname === "/faq"
              ? "bg-[#ff8716] text-white"
              : "hover:text-[#ff8716]"
          }`}
        >
          FAQ
        </Link>
        <Link
          href="/recommended"
          className={`px-3 py-1.5 rounded transition ${
            pathname === "/recommended"
              ? "bg-[#ff8716] text-white"
              : "hover:text-[#ff8716]"
          }`}
        >
          Recommended
        </Link>
        <Link
          href="/contact"
          className={`px-3 py-1.5 rounded transition ${
            pathname === "/contact"
              ? "bg-[#ff8716] text-white"
              : "hover:text-[#ff8716]"
          }`}
        >
          Contact
        </Link>
        <Link
          href="/orders"
          className={`${
            !user || user?.role === "isAdmin"
              ? "hidden"
              : ` px-3 py-1.5 rounded-lg transition  ${
                  pathname === "/orders"
                    ? "bg-[#ff8716] text-white"
                    : "hover:text-[#ff8716]"
                }`
          }`}
        >
          My Orders
        </Link>
        {user?.role === "isAdmin" && (
          <Link
            href="/dashboard"
            className={`px-3 py-1.5 rounded transition ${
              pathname === "/dashboard"
                ? "bg-[#ff8716] text-white"
                : "hover:text-[#ff8716]"
            }`}
          >
            Dashboard
          </Link>
        )}
      </nav>

      <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
        {loading ? (
          <div className="flex items-center gap-3">
            <Skeleton
              variant="rectangular"
              width={90}
              height={38}
              className="rounded"
            />
            <Skeleton
              variant="rectangular"
              width={90}
              height={38}
              className="rounded"
            />
          </div>
        ) : user ? (
          <div className="flex items-center gap-3">
            <Link href={`/profile/${user?.id}`}>
              <span className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded text-sm font-medium flex items-center gap-2 transition cursor-pointer whitespace-nowrap">
                <User className="w-4 h-4 text-[#ff8716]" />
                My Account
              </span>
            </Link>
            <button
              onClick={handleLogout}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded text-sm font-medium flex items-center gap-2 transition whitespace-nowrap"
            >
              <span>Logout</span>
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="bg-[#ff8716] hover:bg-[#e26e02] text-white px-4 xl:px-5 py-2 rounded text-sm font-medium flex items-center gap-2 transition whitespace-nowrap shrink-0"
            >
              <span>Login</span>
              <LogIn className="w-4 h-4" />
            </Link>
            <Link
              href="/register"
              className="bg-[#ff8716] hover:bg-[#e26e02] text-white px-4 xl:px-5 py-2 rounded text-sm font-medium flex items-center gap-2 transition whitespace-nowrap shrink-0"
            >
              <span>Sign Up</span>
              <UserPlus className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
