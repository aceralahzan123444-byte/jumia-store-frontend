/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import { getImageUrl } from "@/components/GetImageUrl";


export default function PromoBannersGrid() {
  const banners = [
    { id: 1, img: "banner3_1.png" },
    { id: 2, img: "banner3_2.png" },
    { id: 3, img: "banner3_3.png" },
    { id: 4, img: "banner3_4.png" },
  ];

  return (
    <section className="container mx-auto px-2 md:px-4 py-6">
      <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="relative bg-white rounded-md md:rounded-lg border border-gray-300 shadow-[0px_0px_5px_0px_#000004] hover:shadow-md transition duration-300 p-2 md:p-4 flex items-center justify-between overflow-hidden h-[120px] md:h-[180px]"
          >
            <Link href="/" className="absolute inset-0 z-10" />

            <div className="flex flex-col justify-between h-full z-0 max-w-[55%]">
              <div>
                <h5 className="text-[10px] md:text-sm font-bold text-gray-800 leading-tight">
                  Break Disc
                </h5>
                <h5 className="text-[10px] md:text-sm font-bold text-gray-800 leading-tight">
                  deals in this
                </h5>
              </div>
              <div className="flex items-center gap-0.5 my-0.5">
                <p className="text-[9px] md:text-xs text-gray-500 leading-none">
                  Up <br /> To
                </p>
                <span className="text-xs md:text-lg font-extrabold text-[#ff8716]">
                  70%
                </span>
              </div>
              <h6 className="text-[10px] md:text-sm font-bold text-gray-700">
                Shop Now
              </h6>
            </div>

            <div className="w-[45%] h-full flex items-center justify-center z-0">
              <img
                src={getImageUrl(banner.img)}
                alt="Promo Banner"
                className="max-h-full max-w-full object-contain hover:scale-105 transition duration-300"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
