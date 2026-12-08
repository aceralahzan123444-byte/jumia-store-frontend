/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowLeft, Plus, Minus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useUser } from "@/context/UserContext";
import { useRouter } from "next/navigation";
import { getImageUrl } from "@/components/GetImageUrl";
export default function CartPage() {
  const router = useRouter();
  const { Cart, totalPrice, updateIncart, deletfromcart, clearcart } =
    useCart();
  const { loading } = useUser();

  const cartItems = Array.isArray(Cart) ? Cart : Cart?.cart || [];

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ff8716]"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="sm:text-2xl text:md font-bold text-gray-800 mb-6 flex items-center gap-2">
        <ShoppingBag className="text-[#ff8716]" />
        Shopping Cart ({cartItems.length} items)
      </h1>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-4">
            {cartItems.map((item) => {
              const productId = item.product_id || item.id;
              const name = item.product_name || item.name;
              const price = Number(item.product_price || item.price || 0);
              const oldPrice = Number(
                item.product_old_price || item.old_price || 0,
              );
              const imageurl = item.product_imageurl || item.imageurl || "";
              const quantity = item.quantity || 1;

              const hasDiscount = oldPrice > price;
              const discountPercent = hasDiscount
                ? Math.round(((oldPrice - price) / oldPrice) * 100)
                : 0;

              return (
                <div
                  key={productId}
                  className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="relative w-20 h-20 flex-shrink-0 bg-gray-50 rounded border border-gray-100 flex items-center justify-center overflow-hidden">
                      {hasDiscount && (
                        <span className="absolute top-1 right-1 w-[25px] bg-red-600 text-white text-[8px] font-bold px-1.3 py-0.3 rounded z-10 shadow-sm text-center">
                          {discountPercent}%
                        </span>
                      )}
                      <img
                        src={getImageUrl(imageurl)}
                        alt={name}
                        className="object-contain w-full h-full p-1"
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
                        {name}
                      </h3>
                      <span className="text-[#ff8716] font-bold text-base mt-1 block">
                        ${price.toFixed(2)}
                      </span>
                      {hasDiscount && (
                        <span className="text-xs text-gray-400 line-through">
                          ${oldPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6">
                    <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                      <button
                        onClick={() => {
                          if (quantity > 1) {
                            updateIncart({ productId, quantity: quantity - 1 });
                          }
                        }}
                        className="p-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 transition"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-4 text-sm font-semibold text-gray-800">
                        {quantity}
                      </span>
                      <button
                        onClick={() => {
                          updateIncart({ productId, quantity: quantity + 1 });
                        }}
                        className="p-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 transition"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button
                      onClick={() => deletfromcart(productId)}
                      className="text-gray-400 hover:text-red-600 p-2 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="flex justify-end">
              <button
                onClick={() => clearcart()}
                className="text-sm text-red-600 hover:text-red-800 font-medium flex items-center gap-1 transition-colors px-2 py-1"
              >
                <Trash2 size={16} />
                Clear Cart
              </button>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm sticky top-4">
              <h2 className="text-lg font-bold text-gray-800 border-b pb-4 mb-4">
                Order Summary
              </h2>

              <div className="flex justify-between items-center mb-3 text-sm text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-800">
                  ${Number(totalPrice).toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center mb-4 text-sm text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>

              <div className="border-t pt-4 mb-6 flex justify-between items-center">
                <span className="text-base font-bold text-gray-800">Total</span>
                <span className="text-xl font-bold text-[#ff8716]">
                  ${Number(totalPrice).toFixed(2)}
                </span>
              </div>

              <button
                onClick={() => router.push("/checkout")}
                className="w-full bg-[#ff8716] hover:bg-[#e26e02] text-white font-medium py-3 rounded-lg transition-colors text-center shadow flex items-center justify-center gap-2"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-lg p-12 text-center flex flex-col items-center justify-center gap-4 shadow-sm">
          <div className="w-20 h-20 bg-orange-50 text-[#ff8716] rounded-full flex items-center justify-center">
            <ShoppingBag size={40} />
          </div>
          <h2 className="text-xl font-semibold text-gray-800">
            Your cart is empty
          </h2>
          <p className="text-gray-500 max-w-sm text-sm">
            Looks like you haven&apos;t added anything to your cart yet. Explore
            our products and find something you love!
          </p>
          <Link
            href="/"
            className="mt-2 bg-[#ff8716] hover:bg-[#e26e02] text-white font-medium px-6 py-2.5 rounded-lg transition-colors flex items-center gap-2 text-sm"
          >
            <ArrowLeft size={16} />
            Start Shopping
          </Link>
        </div>
      )}
    </div>
  );
}
