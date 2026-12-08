/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import productService from "@/api/productService";
import categoryService from "@/api/categoryService";
import Skeleton from "@mui/material/Skeleton";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "../../context/WishListContext";
import { getImageUrl } from "@/components/GetImageUrl";
import {
  Search,
  Star,
  ShoppingCart,
  Heart,
  ChevronLeft,
  ChevronRight,
  Tag,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function Searchpage() {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category");
  const [searchParamsUrl, setSearchParamsUrl] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const searchSwiperRef = useRef(null);
  const categorySwiperRef = useRef(null);
  const { addTocart, isInShoppingCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await productService.getAllProducts({
          search,
          category,
        });
        const list = Array.isArray(data) ? data : [];
        setProducts(list);

        const filteredData = list.filter((item) => {
          const matchesSearch = search
            ? item.name?.toLowerCase().startsWith(search.toLowerCase())
            : true;

          const matchesCategory =
            category && category !== "ALL Categories"
              ? String(item.foreignid) === String(category) ||
                item.category_slug?.toLowerCase() === category.toLowerCase() ||
                item.category_name?.toLowerCase() === category.toLowerCase()
              : true;

          return matchesSearch && matchesCategory;
        });

        setSearchParamsUrl(filteredData);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search, category]);

  const categoryFilteredProducts =
    category && category !== "ALL Categories"
      ? products.filter(
          (item) =>
            String(item.foreignid) === String(category) ||
            item.category_slug?.toLowerCase() === category.toLowerCase() ||
            item.category_name?.toLowerCase() === category.toLowerCase(),
        )
      : [];

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const cats = await categoryService.getAllCategories();
        setCategories(Array.isArray(cats) ? cats : []);
      } catch (err) {
        console.log(err);
      }
    };
    fetchCategories();
  }, []);

  const matchedCategory = categories.find(
    (cat) =>
      String(cat.id).toLowerCase() === String(category || "").toLowerCase() ||
      String(cat.slug || "").toLowerCase() ===
        String(category || "").toLowerCase() ||
      String(cat.name || "").toLowerCase() ===
        String(category || "").toLowerCase(),
  );

  const matchedCategoryName =
    matchedCategory?.name ||
    categoryFilteredProducts[0]?.category_name ||
    category;

  if (loading) {
    return (
      <div className="flex flex-col gap-4 items-center justify-center">
        {[...Array(3)].map((_, i) => (
          <Skeleton
            animation="wave"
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
  return (
    <div>
      {search && (
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between border-b-2 border-[#ff8716] mb-6">
            <div className="relative flex items-center gap-2 bg-[#ff8716] text-white px-6 py-3 font-bold text-sm md:text-base before:content-[''] before:absolute before:top-0 before:left-0 before:w-0 before:h-0 before:z-10 before:bg-white before:border-l-[20px] before:border-l-transparent before:border-b-[20px] before:border-b-[#e26e02]">
              <span>{search} Results</span>
            </div>

            {searchParamsUrl.length > 0 && (
              <div className="flex items-center gap-1 mb-1">
                <button
                  onClick={() => searchSwiperRef.current?.slidePrev()}
                  className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => searchSwiperRef.current?.slideNext()}
                  className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>

          {searchParamsUrl.length > 0 ? (
            <Swiper
              modules={[Navigation, Autoplay]}
              loop={searchParamsUrl.length > 2 ? true : false}
              slidesPerView={searchParamsUrl.length > 1 ? 2 : 1}
              observer={true}
              spaceBetween={10}
              observeParents={true}
              observeSlideChildren={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              onBeforeInit={(swiper) => {
                searchSwiperRef.current = swiper;
              }}
              className="pb-2"
            >
              {searchParamsUrl.map((product) => {
                const hasDiscount =
                  product.old_price &&
                  Number(product.old_price) > Number(product.price);
                const discountPercent = hasDiscount
                  ? Math.round(
                      ((product.old_price - product.price) /
                        product.old_price) *
                        100,
                    )
                  : 0;
                return (
                  <SwiperSlide key={product.id}>
                    <div className="group relative bg-white border border-gray-200 rounded-lg p-4 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 h-full">
                      {hasDiscount && (
                        <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded z-10">
                          {discountPercent}%
                        </div>
                      )}
                      <div className="relative w-full h-48 mb-4 flex items-center justify-center overflow-hidden">
                        <Link
                          href={`/products/${product.id}`}
                          className="w-full h-full flex items-center justify-center"
                        >
                          <img
                            src={getImageUrl(product.imageurl)}
                            alt={product.name || "Product Image"}
                            width={180}
                            height={180}
                            className="object-contain max-h-full group-hover:scale-105 transition-transform duration-300"
                          />
                        </Link>
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-1 text-amber-400">
                          {[...Array(5)].map((_, index) => (
                            <Star key={index} size={14} fill="currentColor" />
                          ))}
                        </div>
                        <Link href={`/products/${product.id}`}>
                          <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 hover:text-[#ff8716] transition-colors min-h-[40px]">
                            {product.name}
                          </h3>
                        </Link>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="sm:text-lg text-sm  font-bold text-[#ff8716]">
                            ${Number(product.price).toFixed(2)}
                          </span>
                          {hasDiscount && (
                            <span className="sm:text-md text-sm  text-gray-400 line-through">
                              ${Number(product.old_price).toFixed(2)}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              addTocart(product);
                            }}
                            className={`flex-1 flex items-center justify-center gap-2 font-bold p-2 sm:py-2 sm:px-3 rounded transition-colors ${
                              isInShoppingCart(product.id)
                                ? "bg-emerald-50 border border-emerald-600 text-emerald-600"
                                : "bg-[#ff8716] hover:bg-[#e26e02] text-white"
                            }`}
                          >
                            <ShoppingCart className="w-2 h-2  sm:w-5 sm:h-5" />
                            <span className="text-[6.5px] sm:text-[12px]">
                              {isInShoppingCart(product.id)
                                ? "Added"
                                : "add to cart"}
                            </span>
                          </button>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              toggleWishlist(product);
                            }}
                            className={`p-1 sm:py-2 sm:px-3 border rounded transition-colors ${
                              isInWishlist(product.id)
                                ? "text-red-500 border-red-500 bg-red-50"
                                : "text-gray-500 border-gray-200 hover:text-red-500 hover:border-red-500"
                            }`}
                          >
                            <Heart className="w-3 h-3  sm:w-5 sm:h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-4 bg-white border border-gray-100 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-orange-50 text-[#ff8716] rounded-full flex items-center justify-center mb-4 text-2xl font-bold">
                <Search />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">
                No products found by this index {`"${search}"`}
              </h3>
              <p className="text-sm text-gray-500 max-w-md">
                We couldn&apos;t find any products matching your search. Try
                checking your spelling or using different keywords.
              </p>
            </div>
          )}
        </div>
      )}

      {category && category !== "ALL Categories" && (
        <section className="container mx-auto px-4 py-6">
          {search ? (
            <div className="sm:bg-gradient-to-r bg-gradient-to-b from-yellow-100/20 to-orange-500 rounded-lg p-6 text-orange-500 flex flex-col sm:flex-row items-center justify-between shadow-md">
              <div className="mb-4 md:mb-0 text-center md:text-start">
                <h3 className="sm:text-lg text-md font-bold capitalize">
                  Explore more from {matchedCategoryName}
                </h3>
                <p className="sm:text-md text-sm font-bold opacity-90">
                  Discover all available products in this category.
                </p>
              </div>
              <Link
                href={`/search?category=${encodeURIComponent(category)}`}
                className="bg-white text-[#ff8716] hover:bg-gray-100 font-bold px-6 py-3 rounded-lg shadow transition flex items-center gap-2 text-sm"
              >
                <span>To Explore More</span>
                <span>&rarr;</span>
              </Link>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between border-b-2 border-[#ff8716] mb-6">
                <div className="relative flex items-center gap-2 bg-[#ff8716] text-white px-6 py-3 font-bold text-sm md:text-base before:content-[''] before:absolute before:top-0 before:left-0 before:w-0 before:h-0 before:z-10 before:bg-white before:border-l-[20px] before:border-l-transparent before:border-b-[20px] before:border-b-[#e26e02]">
                  <Tag size={18} />
                  <span className="uppercase">{matchedCategoryName}</span>
                </div>
                <div className="flex items-center gap-3 mb-1">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => categorySwiperRef.current?.slidePrev()}
                      className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600 bg-white"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() => categorySwiperRef.current?.slideNext()}
                      className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-[#ff8716] hover:text-white hover:border-[#ff8716] transition text-gray-600 bg-white"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {categoryFilteredProducts.length > 0 ? (
                <Swiper
                  modules={[Navigation, Autoplay]}
                  loop={categoryFilteredProducts.length > 2}
                  slidesPerView={2}
                  observer={true}
                  spaceBetween={10}
                  observeParents={true}
                  observeSlideChildren={true}
                  autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }}
                  onBeforeInit={(swiper) => {
                    categorySwiperRef.current = swiper;
                  }}
                  breakpoints={{
                    768: { slidesPerView: 3 },
                    1024: { slidesPerView: 4 },
                    1200: { slidesPerView: 5 },
                  }}
                  className="pb-2"
                >
                  {categoryFilteredProducts.map((item) => {
                    const hasDiscount =
                      item.old_price &&
                      Number(item.old_price) > Number(item.price);
                    const discountPercent = hasDiscount
                      ? Math.round(
                          ((item.old_price - item.price) / item.old_price) *
                            100,
                        )
                      : 0;
                    return (
                      <SwiperSlide key={item.id}>
                        <div className="group relative bg-white border border-gray-200 rounded-lg p-4 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 h-full">
                          {hasDiscount && (
                            <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded z-10">
                              {discountPercent}%
                            </div>
                          )}
                          <div className="relative w-full h-48 mb-4 flex items-center justify-center overflow-hidden">
                            <Link
                              href={`/products/${item.id}`}
                              className="w-full h-full flex items-center justify-center"
                            >
                              <img
                                src={getImageUrl(item.imageurl)}
                                alt={item.name || "Product Image"}
                                width={180}
                                height={180}
                                className="object-contain max-h-full group-hover:scale-105 transition-transform duration-300"
                              />
                            </Link>
                          </div>
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-1 text-amber-400">
                              {[...Array(5)].map((_, index) => (
                                <Star
                                  key={index}
                                  size={14}
                                  fill="currentColor"
                                />
                              ))}
                            </div>
                            <Link href={`/products/${item.id}`}>
                              <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 hover:text-[#ff8716] transition-colors min-h-[40px]">
                                {item.name}
                              </h3>
                            </Link>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="sm:text-lg text-sm font-bold text-[#ff8716]">
                                ${Number(item.price).toFixed(2)}
                              </span>
                              {hasDiscount && (
                                <span className="sm:text-md text-sm text-gray-400 line-through">
                                  ${Number(item.old_price).toFixed(2)}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mt-3">
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  addTocart(item);
                                }}
                                className={`flex-1 flex items-center justify-center gap-2 font-bold p-2 sm:py-2 sm:px-3 rounded transition-colors ${
                                  isInShoppingCart(item.id)
                                    ? "bg-emerald-50 border border-emerald-600 text-emerald-600"
                                    : "bg-[#ff8716] hover:bg-[#e26e02] text-white"
                                }`}
                              >
                                <ShoppingCart className="w-2 h-2 sm:w-5 sm:h-5" />
                                <span className="text-[6.5px] sm:text-[12px]">
                                  {isInShoppingCart(item.id)
                                    ? "Added"
                                    : "add to cart"}
                                </span>
                              </button>
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  toggleWishlist(item);
                                }}
                                className={`p-1 sm:py-2 sm:px-3 border rounded transition-colors ${
                                  isInWishlist(item.id)
                                    ? "text-red-500 border-red-500 bg-red-50"
                                    : "text-gray-500 border-gray-200 hover:text-red-500 hover:border-red-500"
                                }`}
                              >
                                <Heart className="w-3 h-3 sm:w-5 sm:h-5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              ) : (
                <div className="text-center py-10 text-gray-500 font-medium">
                  No products found in this category.
                </div>
              )}
            </>
          )}
        </section>
      )}
    </div>
  );
}
