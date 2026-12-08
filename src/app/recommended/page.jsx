"use client";
import React, { useState, useEffect, useRef } from "react";
import productService from "../../api/productService";
import Skeleton from "@mui/material/Skeleton";
import { Sparkles, Tag, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import HotDeals from "@/components/products/HotDeals";

export default function RecommendedPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const hotDealsSwiperRef = useRef(null);
  const mixSwiperRef = useRef(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await productService.getAllProducts();
        setProducts(data || []);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col gap-4 items-center justify-center">
        {[...Array(4)].map((_, i) => (
          <Skeleton
            key={i}
            variant="rectangular"
            className="bg-gray-500 m-auto"
            width="80%"
            height="200px"
          />
        ))}
      </div>
    );
  }
  const hotDealsProducts = products.filter(
    (item) => item.old_price && Number(item.old_price) > Number(item.price),
  );

  const isNotHotDeal = (item) => !item.old_price;

  const electronicsList = products
    .filter(
      (item) =>
        item.category_name?.toLowerCase() === "electronics" &&
        isNotHotDeal(item),
    )
    .slice(0, 3);

  const mobilesList = products
    .filter(
      (item) =>
        item.category_name?.toLowerCase() === "mobiles" && isNotHotDeal(item),
    )
    .slice(0, 3);

  const appliancesList = products
    .filter(
      (item) =>
        item.category_name?.toLowerCase() === "appliances" &&
        isNotHotDeal(item),
    )
    .slice(0, 3);

  const mixedProducts = [...electronicsList, ...mobilesList, ...appliancesList];

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 selection:bg-orange-500 selection:text-white">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-semibold cursor-default">
            <Sparkles
              className="w-4 h-4 animate-spin"
              style={{ animationDuration: "3s" }}
            />
            <span>Our Suggestions For You</span>
          </div>
          <h1 className="text-[20px] sm:text-[30px] font-semibold text-slate-900 tracking-tight">
            Recommended <span className="text-orange-500">For You</span>
          </h1>
          <p className="text-slate-600 text-[15px] sm:text-[20px]">
            ll Curated items tailored specifically to your shopping preferences
            and browsing history.
          </p>
        </div>

        {/* SECTION 1: HOT DEALS SWIPER */}
        <section className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between border-b-2 border-[#ff8716] mb-6">
            <div className="relative flex items-center gap-2 bg-[#ff8716] text-white px-6 py-3 font-bold text-sm md:text-base before:content-[''] before:absolute before:top-0 before:left-0 before:w-0 before:h-0 before:z-10 before:bg-white before:border-l-[20px] before:border-l-transparent before:border-b-[20px] before:border-b-[#e26e02]">
              <Tag size={18} />
              <span>HOT DEALS</span>
            </div>

            <div className="flex items-center gap-1 mb-1">
              <button
                onClick={() => hotDealsSwiperRef.current?.slidePrev()}
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => hotDealsSwiperRef.current?.slideNext()}
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <Swiper
            modules={[Navigation, Autoplay]}
            loop={true}
            slidesPerView={2}
            observer={true}
            spaceBetween={15}
            observeParents={true}
            observeSlideChildren={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            onBeforeInit={(swiper) => {
              hotDealsSwiperRef.current = swiper;
            }}
            breakpoints={{
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
            className="pb-2"
          >
            {hotDealsProducts.map((item) => (
              <SwiperSlide key={item.id}>
                <HotDeals product={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        {/* SECTION 2: MIXED RECOMMENDATIONS SWIPER (Electronics, Mobiles, Appliances) */}
        <section className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between border-b-2 border-[#ff8716] mb-6">
            <div className="relative flex items-center gap-2 bg-[#ff8716] text-white px-6 py-3 font-extrabold text-sm md:text-base before:content-[''] before:absolute before:top-0 before:left-0 before:w-0 before:h-0 before:z-10 before:bg-white before:border-l-[20px] before:border-l-transparent before:border-b-[20px] before:border-b-[#e26e02]">
              <Tag className="sm:w-8 sm:h-8 w-4 h-4" />
              <span className="sm:text-md md:text-lg text-xs flex flex-col sm:gap-2 sm:flex-row justify-center items-center">
                RECOMMENDED <span>FOR YOU</span>{" "}
              </span>
            </div>

            <div className="flex items-center gap-1 mb-1">
              <button
                onClick={() => mixSwiperRef.current?.slidePrev()}
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => mixSwiperRef.current?.slideNext()}
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <Swiper
            modules={[Navigation, Autoplay]}
            loop={true}
            slidesPerView={2}
            observer={true}
            spaceBetween={15}
            observeParents={true}
            observeSlideChildren={true}
            autoplay={{
              delay: 6000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            onBeforeInit={(swiper) => {
              mixSwiperRef.current = swiper;
            }}
            breakpoints={{
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
            className="pb-2"
          >
            {mixedProducts.map((item) => (
              <SwiperSlide key={item.id}>
                <HotDeals product={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
      </div>
    </div>
  );
}
