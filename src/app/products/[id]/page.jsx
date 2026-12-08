/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ShoppingBag,
  Star,
  ShieldCheck,
  Truck,
  ArrowLeft,
  Plus,
  Minus,
  Check,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useUser } from "@/context/UserContext";
import productService from "@/api/productService";
import { getImageUrl } from "@/components/GetImageUrl";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addTocart, isInShoppingCart } = useCart();
  const { user } = useUser();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        const response = await productService.getProductById(id);
        setProduct(response.product || response);
      } catch (error) {
        console.error("Error fetching product details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProductDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ff8716]"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Product Not Found</h2>
        <p className="text-slate-500">
          The product you are looking for does not exist or has been removed.
        </p>
        <button
          onClick={() => router.push("/")}
          className="bg-[#ff8716] text-white px-6 py-2.5 rounded-xl font-medium transition"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const productId = product.id;
  const name = product.product_name || product.name;
  const price = Number(product.product_price || product.price || 0);
  const oldPrice = Number(product.product_old_price || product.old_price || 0);
  const imageurl = product.product_imageurl || product.imageurl || "";
  const description =
    product.description || "No description available for this product.";
  const category = product.category_name || product.category || "General";

  const hasDiscount = oldPrice > price;
  const discountPercent = hasDiscount
    ? Math.round(((oldPrice - price) / oldPrice) * 100)
    : 0;
  const inCart = isInShoppingCart(productId);

  const handleAddToCart = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    try {
      setAdding(true);
      for (let i = 0; i < quantity; i++) {
        await addTocart(productId);
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl space-y-12">
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 text-white hover:bg-[#e26e02] transition font-semibold text-lg bg-[#ff8716] p-1 rounded-md"
      >
        <ArrowLeft size={18} />
        <span>Back</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-gray-200 p-8 rounded-3xl border border-slate-400 shadow-sm">
        <div className="relative bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center p-6 h-[400px] lg:h-[450px] overflow-hidden group">
          {hasDiscount && (
            <span className="absolute top-4 left-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-sm">
              {discountPercent}% OFF
            </span>
          )}
          <img
            src={getImageUrl(imageurl)}
            alt={name}
            className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
          />
        </div>

        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-wider font-bold text-[#ff8716] bg-orange-50 px-3 py-1 rounded-full w-fit block">
              {category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
              {name}
            </h1>

            <div className="flex items-center gap-2">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <span className="text-sm font-semibold text-slate-600">
                4.8 (179 Reviews)
              </span>
            </div>

            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-3xl font-extrabold text-[#ff8716]">
                ${price.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-lg text-slate-400 line-through">
                  ${oldPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          <hr className="border-slate-100" />

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-slate-700">
                Quantity:
              </span>
              <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-slate-50">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2.5 hover:bg-slate-200 text-slate-600 transition"
                >
                  <Minus size={16} />
                </button>
                <span className="px-5 text-base font-bold text-slate-800">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2.5 hover:bg-slate-200 text-slate-600 transition"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={adding}
              className={`w-full py-3.5 rounded-xl font-semibold text-white transition flex items-center justify-center gap-2 shadow-lg ${
                inCart
                  ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20"
                  : "bg-[#ff8716] hover:bg-[#e26e02] shadow-[#ff8716]/20"
              }`}
            >
              {inCart ? (
                <>
                  <Check size={20} />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={20} />
                  <span>{adding ? "Adding..." : "Add to Cart"}</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs text-slate-600 font-medium">
            <div className="flex items-center gap-2">
              <Truck className="text-[#ff8716]" size={20} />
              <span>Free Delivery on orders over $35</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-[#ff8716]" size={20} />
              <span>1 Year Official Warranty</span>
            </div>
          </div>
        </div>
      </div>

      <div className=" rounded-3xl border border-slate-100 p-8 shadow-sm space-y-6 border border-slate-500 bg-gray-200">
        <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">
          About This Item
        </h2>
        <div className="text-slate-600 leading-relaxed space-y-4 text-base">
          <p>{description}</p>
          <ul className="list-disc list-inside space-y-2 text-slate-700 font-medium">
            <li>
              High-quality durable materials built for long-lasting performance.
            </li>
            <li>Energy-efficient and designed for modern households.</li>
            <li>Tested and certified for safety and reliability.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
