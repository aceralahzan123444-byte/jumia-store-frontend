/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useUser } from "@/context/UserContext";
import {
  Package,
  Clock,
  CheckCircle2,
  AlertCircle,
  ShoppingBag,
  ArrowRight,
  ListChecks,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { Skeleton } from "@mui/material";
import { getUserOrders } from "@/api/orderService";
import { useSearchParams, useRouter } from "next/navigation";
import { getImageUrl } from "@/components/GetImageUrl";

function OrdersContent() {
  const { user, loading: authLoading } = useUser();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [_error, setError] = useState(null);

  const [openOrderId, setOpenOrderId] = useState(null);

  const toggleAccordion = (orderId) => {
    setOpenOrderId(openOrderId === orderId ? null : orderId);
  };

  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    if (!user?.id) return;

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const data = await getUserOrders(user.id);
        const fetchedOrders = data.order || [];
        setOrders(fetchedOrders);
      } catch (err) {
        setError(err.message || "Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user?.id, searchParams, router]);

  if (authLoading || loading) {
    return (
      <div className="container mx-auto px-4 py-10 max-w-4xl space-y-4">
        <Skeleton variant="rectangular" height={60} className="rounded-xl" />
        <Skeleton variant="rectangular" height={120} className="rounded-xl" />
        <Skeleton variant="rectangular" height={120} className="rounded-xl" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 space-y-4">
        <div className="w-20 h-20 bg-amber-50 text-[#ff8716] rounded-full flex items-center justify-center">
          <AlertCircle className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Please Login</h2>
        <p className="text-slate-500 text-lg max-w-sm">
          You need to be logged in to view your orders history.
        </p>
        <Link
          href="/login"
          className="bg-[#ff8716] hover:bg-[#e26e02] text-white px-6 py-2.5 rounded-xl font-medium transition shadow-md"
        >
          Login Now
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <h1 className="flex items-center gap-1 mb-8 rounded-md text-xl font-bold text-slate-900 bg-orange-300/30 w-fit p-1">
        <div className="w-10 h-10 text-[#ff8716] flex items-center justify-center">
          <Package
            className="w-6 h-6 animate-spin"
            style={{ animationDuration: "1s" }}
          />
        </div>
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center space-y-4 shadow-sm">
          <div className="w-20 h-20 bg-orange-50 text-[#ff8716] rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-bold text-slate-800">No Orders Yet</h2>
          <p className="text-slate-500 text-lg max-w-sm mx-auto">
            You haven&apos;t placed any orders yet. Explore our products and
            start shopping!
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#ff8716] hover:bg-[#e26e02] text-white px-6 py-3 rounded-xl font-semibold transition shadow-md shadow-[#ff8716]/20 text-lg"
          >
            <span>Start Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const isOpen = openOrderId === order.id;
            return (
              <div
                key={order.id}
                className="bg-orange-300/30 rounded-2xl border border-orange-300 p-6 shadow-sm hover:shadow-md transition space-y-4 overflow-hidden"
              >
                {/* Order Header Info */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-orange-100">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 bg-white rounded-md p-1">
                      <span className="w-[30%] text-start sm:text-lg text-sm font-bold text-orange-500">
                        Order ID:
                      </span>
                      <span className="sm:text-md text-sm text-end line-clamp-1 sm:line-clamp-none font-bold text-slate-700 px-2 py-0.5">
                        {order.id}
                      </span>
                    </div>
                    <p className="bg-white rounded-md p-1 sm:text-md text:sm font-bold text-slate-800 line-clamp-1 sm:line-clamp-none">
                      <span className="font-bold text-orange-500 sm:text-lg text-sm">
                        Address:
                      </span>{" "}
                      {order.shippingaddress}
                    </p>
                    <p className="bg-white rounded-md p-1 sm:text-md text-sm font-bold text-slate-800">
                      <span className="sm:text-lg text-sm font-bold text-orange-500">
                        Order Date:
                      </span>{" "}
                      {new Date(order.createdat).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                    <div className="text-left md:text-right">
                      <span className="text-lg font-bold text-orange-500 block">
                        Total Price
                      </span>
                      <span className="text-lg font-bold text-slate-900">
                        ${order.totalprice}
                      </span>
                    </div>

                    <div>
                      {order.status === "Paid" ? (
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-lg font-semibold">
                          <CheckCircle2 className="w-5 h-5" />
                          Paid
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-sm font-semibold">
                          <Clock className="w-3.5 h-3.5" />
                          {order.status}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* 🔹 Dropdown Button & Header for Ordered Products */}
                <button
                  onClick={() => toggleAccordion(order.id)}
                  className="w-full flex items-center justify-between text-left focus:outline-none pt-2 group cursor-pointer"
                >
                  <h4 className="text-md font-bold text-slate-800 uppercase tracking-wider flex items-center transition gap-3">
                    <ListChecks className="w-5 h-5 text-[#ff8716]" />
                    Ordered Products ({order.items?.length || 0})
                  </h4>
                  <div
                    className={`w-8 h-8 rounded-full border-[5px] hover:border-orange-500 flex items-center justify-center bg-white border border-orange-200 transition-transform duration-300 ${
                      isOpen
                        ? "rotate-180 bg-orange-100 text-orange-600"
                        : "text-slate-400"
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {/* 🔹 Dropdown Content / Accordion List */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="divide-y divide-orange-100 border-t border-orange-100 pt-2 mt-2">
                      {order.items &&
                        order.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="py-3 flex items-center justify-between text-lg font-bold"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-white border border-slate-200 rounded-xl overflow-hidden flex items-center justify-center p-1">
                                <img
                                  src={
                                    item.imageurl
                                      ? getImageUrl(item.imageurl)
                                      : "/placeholder.png"
                                  }
                                  alt={item.name}
                                  className="w-full h-full object-contain"
                                />
                              </div>
                              <div>
                                <p className="font-semibold text-slate-800 text-base">
                                  {item.name}
                                </p>
                                <div className="w-[100px] sm:w-full text-sm font-bold text-orange-500 flex sm:flex-row flex-col items-center justify-center gap-3 mt-0.5 bg-white rounded-md p-1">
                                  <span className="flex sm:flex-row flex-col items-center justify-center gap-1">
                                    Unit Price: <span>${item.unit_price}</span>
                                  </span>
                                  <span>•</span>
                                  <span>Quantity: x{item.quantity}</span>
                                </div>
                              </div>
                            </div>
                            <span className="font-bold text-slate-900 text-base">
                              ${(item.unit_price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense
      fallback={<div className="text-center py-10">Loading orders...</div>}
    >
      <OrdersContent />
    </Suspense>
  );
}
