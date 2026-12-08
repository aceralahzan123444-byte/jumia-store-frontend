/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import Link from "next/link";
import { useWishlist } from "../../context/WishListContext";
import { useCart } from "../../context/CartContext";
import { useRef } from "react";
import { getImageUrl } from "@/components/GetImageUrl";
import {
  Trash2,
  ShoppingCart,
  Star,
  Tag,
  Heart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addTocart, isInShoppingCart } = useCart();

  const searchSwiperRef = useRef(null);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between border-b-2 border-[#ff8716] mb-6">
        <h1 className="relative flex items-center gap-2 bg-[#ff8716] text-white px-6 py-3 font-bold text-sm md:text-base before:content-[''] before:absolute before:top-0 before:left-0 before:w-0 before:h-0 before:z-10 before:bg-white before:border-l-[20px] before:border-l-transparent before:border-b-[20px] before:border-b-[#e26e02]">
          <Tag size={18} />
          My Wishlist ({wishlist.length})
        </h1>
        <div className="flex items-center gap-4 mb-1">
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
      </div>
      {wishlist.length > 0 ? (
        <Swiper
          modules={[Navigation, Autoplay]}
          loop={wishlist.length > 2 ? true : false}
          slidesPerView={wishlist.length > 1 ? 2 : 1}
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
            searchSwiperRef.current = swiper;
          }}
          className="pb-2"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {wishlist.map((product) => {
              const hasDiscount =
                product.old_price &&
                Number(product.old_price) > Number(product.price);
              const discountPercent = hasDiscount
                ? Math.round(
                    ((product.old_price - product.price) / product.old_price) *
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
                        href={`/product/${product.id}`}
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
                          onClick={() => toggleWishlist(product)}
                          className="p-1 sm:py-2 sm:px-3 border border-gray-200 rounded text-gray-400 hover:text-red-500 hover:border-red-500 transition-colors"
                          title="Remove"
                        >
                          <Trash2 className="w-3 h-3  sm:w-5 sm:h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </div>
        </Swiper>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-white border border-gray-100 rounded-lg text-center">
          <Heart className="w-16 h-16 text-gray-300 mb-4" />
          <h3 className="text-lg font-bold text-gray-800 mb-1">
            Your Wishlist is Empty
          </h3>
          <p className="text-sm text-gray-500 mb-6">
            Explore products and add your favorites here!
          </p>
          <Link
            href="/"
            className="bg-[#ff8716] hover:bg-[#e26e02] text-white px-6 py-2.5 rounded font-medium text-sm transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      )}
    </div>
  );
}
