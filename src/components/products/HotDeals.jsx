/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { useWishlist } from "@/context/WishListContext";
import { useCart } from "@/context/CartContext";
import { getImageUrl } from "@/components/GetImageUrl";


export default function HotDeals({ product }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addTocart, isInShoppingCart } = useCart();
  if (!product) return null;

  const hasDiscount =
    product.old_price && Number(product.old_price) > Number(product.price);
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.old_price - product.price) / product.old_price) * 100,
      )
    : 0;
  return (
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

        <div className="flex items-center gap-2 mt-1 w-full">
          <span className="sm:text-lg text-sm  font-bold text-[#ff8716]">
            ${Number(product.price).toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="sm:text-md text-xs w-full text-gray-400 line-through">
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
            <ShoppingCart className="w-3 h-3 sm:w-5 sm:h-5" />
            <span className="text-[7px] sm:text-[12px]">
              {isInShoppingCart(product.id) ? "Added" : "add to cart"}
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
  );
}
