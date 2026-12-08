"use client";
import React from "react";
import {
  Truck,
  ShieldCheck,
  Headphones,
  Eye,
  CheckCircle2,
} from "lucide-react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function OverviewPage() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 selection:bg-orange-500 selection:text-white">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-semibold transition-all duration-300 hover:scale-105 cursor-default shadow-sm">
            <Eye
              className="w-4 h-4 animate-spin"
              style={{ animationDuration: "3s" }}
            />
            <span>Discover The Future Of Shopping</span>
          </div>
          <h1 className="text-[20px] sm:text-[30px] font-semibold text-slate-900 tracking-tight leading-tight">
            Platform{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
              Overview
            </span>
          </h1>
          <p className="text-[15px] sm:text-[20px] text-slate-600 leading-relaxed">
            Your premier destination for a smart, secure, and fast shopping
            experience that meets all your needs with absolute ease.
          </p>
        </div>

        {/* Core Features / Why Us */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-100 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all duration-500 shadow-inner">
                <Truck className="w-7 h-7 transition-transform duration-500 group-hover:scale-110" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors duration-300">
                Fast & Secure Shipping
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We reach you wherever you are with maximum speed and guarantee
                the safety of your orders.
              </p>
            </div>
          </div>

          <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-100 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all duration-500 shadow-inner">
                <ShieldCheck className="w-7 h-7 transition-transform duration-500 group-hover:scale-110" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors duration-300">
                Secure Electronic Payment
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Multiple payment methods protected by the latest global
                encryption technologies.
              </p>
            </div>
          </div>

          <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-100 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all duration-500 shadow-inner">
                <Headphones className="w-7 h-7 transition-transform duration-500 group-hover:scale-110" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors duration-300">
                24/7 Technical Support
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                A dedicated team ready to answer your inquiries around the clock
                with top efficiency.
              </p>
            </div>
          </div>
        </div>

        {/* Platform Stats */}
        <div
          ref={ref}
          className="relative overflow-hidden bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white rounded-3xl p-10 shadow-xl transition-all duration-700 transform hover:scale-[1.01]"
        >
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-orange-400/30">
            {/* Stat 1 */}
            <div className="space-y-2 pt-4 sm:pt-0">
              <div className="text-4xl sm:text-5xl font-normal tracking-tight">
                +
                {inView ? (
                  <CountUp start={0} end={10000} duration={2.5} separator="," />
                ) : (
                  "0"
                )}
              </div>
              <div className="text-orange-100 text-sm font-medium tracking-wide uppercase">
                Satisfied Customers
              </div>
            </div>

            {/* Stat 2 */}
            <div className="space-y-2 pt-4 sm:pt-0">
              <div className="text-4xl sm:text-5xl font-normal tracking-tight">
                +{inView ? <CountUp start={0} end={500} duration={2} /> : "0"}
              </div>
              <div className="text-orange-100 text-sm font-medium tracking-wide uppercase">
                Featured Products
              </div>
            </div>

            {/* Stat 3 */}
            <div className="space-y-2 pt-4 sm:pt-0">
              <div className="text-4xl sm:text-5xl font-normal tracking-tight">
                {inView ? <CountUp start={0} end={99} duration={2} /> : "0"}%
              </div>
              <div className="text-orange-100 text-sm font-medium tracking-wide uppercase">
                Customer Satisfaction
              </div>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-slate-900">
              THE PROCESS FROM A TO Z
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              Get started in three simple and quick steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 space-y-4 group">
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 bg-orange-100 text-orange-600 font-bold rounded-xl flex items-center justify-center text-lg group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                  1
                </span>
                <CheckCircle2 className="w-5 h-5 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h4 className="text-xl font-bold text-slate-900">
                Choose Your Product
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Browse our diverse sections and choose what perfectly fits your
                requirements.
              </p>
            </div>

            <div className="relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 space-y-4 group">
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 bg-orange-100 text-orange-600 font-bold rounded-xl flex items-center justify-center text-lg group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                  2
                </span>
                <CheckCircle2 className="w-5 h-5 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h4 className="text-xl font-bold text-slate-900">
                Complete the Order
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Add items to your cart and complete the payment process safely
                and seamlessly.
              </p>
            </div>

            <div className="relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 space-y-4 group">
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 bg-orange-100 text-orange-600 font-bold rounded-xl flex items-center justify-center text-lg group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                  3
                </span>
                <CheckCircle2 className="w-5 h-5 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h4 className="text-xl font-bold text-slate-900">
                Receive Your Order
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Track your shipment smoothly until it arrives securely right at
                your doorstep.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
