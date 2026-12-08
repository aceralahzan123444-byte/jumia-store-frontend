/* eslint-disable @next/next/no-img-element */
"use client";
import { getImageUrl } from "@/components/GetImageUrl";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
export default function HomeSlider() {
  return (
    <section className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3 rounded-lg overflow-hidden border-r border-gray-100 shadow-[0px_0px_10px_0px_] gap-4 h-[250px] sm:h-[300px] lg:h-[100%] md:w-[100%] min-w-0 w-full">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            style={{
              "--swiper-pagination-color": "#ff8716",
              "--swiper-pagination-bullet-inactive-color": "#cbd5e1",
              "--swiper-pagination-bullet-inactive-opacity": "1",
            }}
            className="w-full h-full rounded-lg"
          >
            <SwiperSlide>
              <Link href="/" className="block w-full h-full">
                <img
                  src={getImageUrl("banner_home1.png")}
                  alt="Main Banner 1"
                  className="w-full h-full xs:object-fill sm:object-cover object-contain rounded-lg bg-gray-300/70"
                />
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link href="/">
                <img
                  src={getImageUrl("banner_home2.png")}
                  alt="Main Banner 2"
                  className="w-full h-full xs:object-fill sm:object-cover object-contain rounded-lg bg-gray-300/70"
                />
              </Link>
            </SwiperSlide>
          </Swiper>
        </div>

        <div className="lg:col-span-1 flex flex-col gap-4 hidden lg:block lg:h-[100%]">
          <div className="rounded-lg overflow-hidden border-r border-gray-100 shadow-[0px_0px_10px_0px]">
            <Link href="/" className="block w-full h-full">
              <img
                src={getImageUrl("banner_home3.png")}
                alt="Promo Banner"
                className="w-full h-full object-cover rounded-lg hover:scale-[1.01] transition duration-300"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
