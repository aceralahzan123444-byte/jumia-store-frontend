/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import { getImageUrl } from "../GetImageUrl";
export default function Footer() {
  return (
    <footer className="w-[80%] mb-[20px] m-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row justify-between gap-3 rounded-md items-center shadow-[0px_0px_5px_2px] shadow-gray-500 bg-white">
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap justify-center md:justify-start items-center text-center md:text-left gap-1.5 sm:gap-2 font-bold text-xs sm:text-base lg:text-[20px]">
          &copy; {new Date().getFullYear()}{" "}
          <span className="text-orange-500">Jumia-Store</span> All Rights
          Reserved.
        </p>
      </div>
      <Link href="/" className="shrink-0">
        <img
          src={getImageUrl("payment_method.png")}
          alt="Payment Methods"
          className="w-32 md:w-48"
        />
      </Link>
    </footer>
  );
}
