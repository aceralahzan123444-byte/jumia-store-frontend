/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import { getImageUrl } from "@/components/GetImageUrl";
export default function FirstBigBanners() {
  const BigBanner = [
    { id: 1, img: "banner_box4.jpg" },
    { id: 2, img: "banner_box5.jpg" },
  ];
  return (
    <section className="px-2 md:px-4 py-6 w-full m-auto flex items-center justify-center">
      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4">
        {BigBanner.map((banner) => (
          <div key={banner.id}>
            <Link href="/">
              <img
                src={getImageUrl(banner.img)}
                alt="Promo Banner"
                className="m-auto sm:max-h[70%] sm:max-w-[80%] md:max-h-full md:max-w-full object-contain hover:scale-105 transition duration-300"
              />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
