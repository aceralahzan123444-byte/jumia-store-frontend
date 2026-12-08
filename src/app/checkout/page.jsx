"use client";
import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useUser } from "@/context/UserContext";
import { CreateOrder } from "@/api/orderService";
import { MapPin, CreditCard, Loader2, ShieldCheck } from "lucide-react";
import paymentService from "@/api/paymentService";
export default function CheckoutPage() {
  const router = useRouter();
  const { Cart, totalPrice, clearcart } = useCart();
  const { user } = useUser();
  const [addressForm, setAddressForm] = useState(() => {
    if (typeof window === "undefined") {
      return {
        city: "",
        street: "",
        buildingNumber: "",
        floorNumber: "",
        apartmentNumber: "",
      };
    }

    const savedAddressForm = sessionStorage.getItem("addressForm");
    if (!savedAddressForm) {
      return {
        city: "",
        street: "",
        buildingNumber: "",
        floorNumber: "",
        apartmentNumber: "",
      };
    }

    try {
      return JSON.parse(savedAddressForm);
    } catch {
      return {
        city: "",
        street: "",
        buildingNumber: "",
        floorNumber: "",
        apartmentNumber: "",
      };
    }
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("addressForm", JSON.stringify(addressForm));
    }
  }, [addressForm]);

  const [paymentMethod, setPaymentMethod] = useState("PayMob");
  const [loading, setLoading] = useState(false);

  const cartItems = Array.isArray(Cart) ? Cart : Cart?.cart || [];

  const calculatedTotal = cartItems.reduce((acc, item) => {
    const price = Number(item.product_price || item.price || 0);
    const qty = Number(item.quantity || 1);
    return acc + price * qty;
  }, 0);

  const finalTotal = Number(totalPrice > 0 ? totalPrice : calculatedTotal);

  const handleInputChange = (e) => {
    setAddressForm({ ...addressForm, [e.target.name]: e.target.value });
  };

  const handleConfirmToPay = async (e) => {
    e.preventDefault();

    const { city, street, buildingNumber, floorNumber, apartmentNumber } =
      addressForm;
    if (!city || !street || !buildingNumber) {
      alert("Please fill in at least City, Street, and Building Number.");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      router.push("/");
      return;
    }

    try {
      setLoading(true);

      const fullShippingAddress = `${city}, Street: ${street}, Building: ${buildingNumber}, Floor: ${floorNumber || "N/A"}, Apt: ${apartmentNumber || "N/A"}`;

      const orderData = {
        userid: user?.id,
        shippingaddress: fullShippingAddress,
        paymentmethod: paymentMethod,
        items: cartItems.map((item) => ({
          product_id: item.product_id,
          quantity: item.quantity,
          product_name: item.product_name || item.name,
        })),
      };

      if (paymentMethod === "Cash On Delivery") {
        const orderResponse = await CreateOrder(orderData);
        const orderId = orderResponse?.id || orderResponse?.order?.id;
        if (!orderId) {
          throw new Error("Failed to create order ID.");
        }
        await clearcart();
        alert("Order placed successfully! You will pay upon delivery.");
        router.push("/orders");
      }

      if (paymentMethod === "PayMob") {
        const checkoutResponse = await paymentService.CreateCheckout(orderData);
        if (checkoutResponse?.checkoutUrl) {
          window.location.href = checkoutResponse.checkoutUrl;
        } else {
          throw new Error("Failed to get checkout URL.");
        }
      }
    } catch (error) {
      console.error("Checkout submission error:", error);
      alert(error?.message || "Failed to process checkout. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Checkout & <span className="text-[#ff8716]">Payment</span>
          </h1>
          <p className="text-slate-600 text-sm">
            Complete your shipping details and choose your preferred payment
            method.
          </p>
        </div>

        <div className="flex flex-col justify-center items-center w-full gap-8">
          {/* Form Section */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm w-full">
            <form onSubmit={handleConfirmToPay} className="space-y-6">
              <h2 className="text-base font-bold text-slate-800 flex items-center gap-2 border-b pb-3">
                <MapPin className="w-5 h-5 text-[#ff8716]" />
                Shipping Address Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-600">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={addressForm.city}
                    onChange={handleInputChange}
                    placeholder="e.g. Cairo"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#ff8716] text-sm text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-600">
                    Street
                  </label>
                  <input
                    type="text"
                    name="street"
                    required
                    value={addressForm.street}
                    onChange={handleInputChange}
                    placeholder="e.g. Tahrir St."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#ff8716] text-sm text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-600">
                    Building Number
                  </label>
                  <input
                    type="text"
                    name="buildingNumber"
                    required
                    value={addressForm.buildingNumber}
                    onChange={handleInputChange}
                    placeholder="e.g. 14"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#ff8716] text-sm text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-600">
                    Floor Number
                  </label>
                  <input
                    type="text"
                    name="floorNumber"
                    value={addressForm.floorNumber}
                    onChange={handleInputChange}
                    placeholder="e.g. 3"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#ff8716] text-sm text-slate-800"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-600">
                    Apartment Number
                  </label>
                  <input
                    type="text"
                    name="apartmentNumber"
                    value={addressForm.apartmentNumber}
                    onChange={handleInputChange}
                    placeholder="e.g. 12"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#ff8716] text-sm text-slate-800"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-3 pt-4 border-t">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#ff8716]" />
                  Payment Method
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === "PayMob"
                        ? "border-[#ff8716] bg-orange-50/50 ring-2 ring-[#ff8716]/20"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="PayMob"
                      checked={paymentMethod === "PayMob"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="text-[#ff8716] focus:ring-[#ff8716]"
                    />
                    <div>
                      <span className="block text-sm font-semibold text-slate-800">
                        PayMob Online
                      </span>
                      <span className="block text-xs text-slate-500">
                        Credit / Debit Card
                      </span>
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === "Cash On Delivery"
                        ? "border-[#ff8716] bg-orange-50/50 ring-2 ring-[#ff8716]/20"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash On Delivery"
                      checked={paymentMethod === "Cash On Delivery"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="text-[#ff8716] focus:ring-[#ff8716]"
                    />
                    <div>
                      <span className="block text-sm font-semibold text-slate-800">
                        Cash On Delivery
                      </span>
                      <span className="block text-xs text-slate-500">
                        Pay when you receive
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#ff8716] hover:bg-[#e26e02] text-white font-semibold py-3.5 rounded-xl transition-all shadow-md shadow-[#ff8716]/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading && <Loader2 className="w-5 h-5 animate-spin" />}
                <span>
                  {loading ? "Processing Order..." : "Confirm to Pay"}
                </span>
              </button>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm w-full space-y-4">
            <h2 className="text-base font-bold text-slate-800 border-b pb-3">
              Order Summary
            </h2>
            <div className="space-y-2 text-sm text-slate-600">
              <div className="flex justify-between">
                <span>Items Count:</span>
                <span className="font-semibold text-slate-800">
                  {cartItems.length}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span className="text-emerald-600 font-medium">Free</span>
              </div>
              <div className="border-t pt-3 flex justify-between items-center text-base font-bold text-slate-900">
                <span>Total:</span>
                <span className="text-[#ff8716]">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-3 text-xs text-slate-500">
              <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <span>Secure checkout powered by Paymob & SSL encryption.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
