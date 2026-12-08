"use client";
import productService from "../../api/productService";
import categoryService from "../../api/categoryService";
import { useState, useEffect, useRef } from "react";
import Skeleton from "@mui/material/Skeleton";
import { Tag, ChevronLeft, ChevronRight } from "lucide-react";
import HotDeals from "./HotDeals.jsx";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import FirstBigBanners from "./FirstBigBanners";
import Electronics from "./Electronics";
import Appliances from "./Appliances";
import Mobiles from "./Mobiles";
import SecondMiniBanners from "./SecondMiniBanners";
import "swiper/css";
import "swiper/css/autoplay";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const swiperRef = useRef(null),
    swiperRef2 = useRef(null),
    swiperRef3 = useRef(null),
    swiperRef4 = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [productsData, categoriesData] = await Promise.all([
          productService.getAllProducts(),
          categoryService.getAllCategories(),
        ]);
        setProducts(Array.isArray(productsData) ? productsData : []);
        setCategories(Array.isArray(categoriesData) ? categoriesData : []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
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

  const getCategoryProducts = (categoryId) => {
    if (!categoryId) return [];
    return products.filter(
      (item) => String(item.foreignid) === String(categoryId),
    );
  };

  const orderedCategories = [...categories].reverse();
  const firstCategory = orderedCategories[0];
  const secondCategory = orderedCategories[1];
  const thirdCategory = orderedCategories[2];

  const firstCategoryProducts = getCategoryProducts(firstCategory?.id);
  const secondCategoryProducts = getCategoryProducts(secondCategory?.id);
  const thirdCategoryProducts = getCategoryProducts(thirdCategory?.id);

  return (
    <div>
      {/* HOT DEALS */}
      <section className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between border-b-2 border-[#ff8716] mb-6">
          <div className="relative flex items-center gap-2 bg-[#ff8716] text-white px-6 py-3 font-bold text-sm md:text-base before:content-[''] before:absolute before:top-0 before:left-0 before:w-0 before:h-0 before:z-10 before:bg-white before:border-l-[20px] before:border-l-transparent before:border-b-[20px] before:border-b-[#e26e02]">
            <Tag size={18} />
            <span>HOT DEALS</span>
          </div>

          <div className="flex items-center gap-1 mb-1">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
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
          spaceBetween={5}
          observeParents={true}
          observeSlideChildren={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          breakpoints={{
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1200: { slidesPerView: 5 },
          }}
          className="pb-2"
        >
          {products
            ?.filter(
              (item) =>
                item.old_price && Number(item.old_price) > Number(item.price),
            )
            .map((item) => (
              <SwiperSlide key={item.id}>
                <HotDeals product={item} />
              </SwiperSlide>
            ))}
        </Swiper>
      </section>

      {/* FIRST BIG BANNERS */}
      <FirstBigBanners />

      {/* SLIDER 1 */}
      {firstCategory && (
        <section className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between border-b-2 border-[#ff8716] mb-6">
            <div className="relative flex items-center gap-2 bg-[#ff8716] text-white px-6 py-3 font-bold text-sm md:text-base before:content-[''] before:absolute before:top-0 before:left-0 before:w-0 before:h-0 before:z-10 before:bg-white before:border-l-[20px] before:border-l-transparent before:border-b-[20px] before:border-b-[#e26e02]">
              <Tag size={18} />
              <span>{firstCategory.name}</span>
            </div>

            <div className="flex items-center gap-1 mb-1">
              <button
                onClick={() => swiperRef2.current?.slidePrev()}
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => swiperRef2.current?.slideNext()}
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <Swiper
            modules={[Navigation, Autoplay]}
            loop={firstCategoryProducts.length > 2}
            slidesPerView={2}
            observer={true}
            spaceBetween={5}
            observeParents={true}
            observeSlideChildren={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            onBeforeInit={(swiper) => {
              swiperRef2.current = swiper;
            }}
            breakpoints={{
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
              1200: { slidesPerView: 5 },
            }}
            className="pb-2"
          >
            {firstCategoryProducts.map((item) => (
              <SwiperSlide key={item.id}>
                <Electronics product={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
      )}

      {/* SLIDER 2 */}
      {secondCategory && (
        <section className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between border-b-2 border-[#ff8716] mb-6">
            <div className="relative flex items-center gap-2 bg-[#ff8716] text-white px-6 py-3 font-bold text-sm md:text-base before:content-[''] before:absolute before:top-0 before:left-0 before:w-0 before:h-0 before:z-10 before:bg-white before:border-l-[20px] before:border-l-transparent before:border-b-[20px] before:border-b-[#e26e02]">
              <Tag size={18} />
              <span>{secondCategory.name}</span>
            </div>

            <div className="flex items-center gap-1 mb-1">
              <button
                onClick={() => swiperRef3.current?.slidePrev()}
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => swiperRef3.current?.slideNext()}
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <Swiper
            modules={[Navigation, Autoplay]}
            loop={secondCategoryProducts.length > 2}
            slidesPerView={2}
            observer={true}
            spaceBetween={5}
            observeParents={true}
            observeSlideChildren={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            onBeforeInit={(swiper) => {
              swiperRef3.current = swiper;
            }}
            breakpoints={{
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
              1200: { slidesPerView: 5 },
            }}
            className="pb-2"
          >
            {secondCategoryProducts.map((item) => (
              <SwiperSlide key={item.id}>
                <Appliances product={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
      )}

      {/* SECOND MINI BANNERS */}
      <SecondMiniBanners />

      {/* SLIDER 3 */}
      {thirdCategory && (
        <section className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between border-b-2 border-[#ff8716] mb-6">
            <div className="relative flex items-center gap-2 bg-[#ff8716] text-white px-6 py-3 font-bold text-sm md:text-base before:content-[''] before:absolute before:top-0 before:left-0 before:w-0 before:h-0 before:z-10 before:bg-white before:border-l-[20px] before:border-l-transparent before:border-b-[20px] before:border-b-[#e26e02]">
              <Tag size={18} />
              <span>{thirdCategory.name}</span>
            </div>

            <div className="flex items-center gap-1 mb-1">
              <button
                onClick={() => swiperRef4.current?.slidePrev()}
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => swiperRef4.current?.slideNext()}
                className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <Swiper
            modules={[Navigation, Autoplay]}
            loop={thirdCategoryProducts.length > 2}
            slidesPerView={2}
            observer={true}
            spaceBetween={5}
            observeParents={true}
            observeSlideChildren={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            onBeforeInit={(swiper) => {
              swiperRef4.current = swiper;
            }}
            breakpoints={{
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
              1200: { slidesPerView: 5 },
            }}
            className="pb-2"
          >
            {thirdCategoryProducts.map((item) => (
              <SwiperSlide key={item.id}>
                <Mobiles product={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
      )}
    </div>
  );
}
