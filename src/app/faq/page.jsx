"use client";
import React, { useState } from "react";
import { Search, ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import Link from "next/link";

const faqData = [
  {
    id: 1,
    category: "Shipping",
    question: "How long does shipping take?",
    answer:
      "Standard shipping typically takes 3-5 business days. Express delivery options are available at checkout for faster delivery within 1-2 business days.",
  },
  {
    id: 2,
    category: "Shipping",
    question: "Can I track my order in real-time?",
    answer:
      "Yes! Once your order is shipped, you will receive a tracking link via email and SMS to monitor your package every step of the way.",
  },
  {
    id: 3,
    category: "Payment",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit/debit cards (Visa, MasterCard), PayPal, Apple Pay, and Cash on Delivery (COD) in selected regions.",
  },
  {
    id: 4,
    category: "Payment",
    question: "Is my payment information secure?",
    answer:
      "Absolute security is guaranteed. All transactions are encrypted using end-to-end SSL technology to ensure your data remains protected.",
  },
  {
    id: 5,
    category: "Orders",
    question: "How can I cancel or change my order?",
    answer:
      "You can modify or cancel your order within 1 hour of placing it directly from your account dashboard or by contacting our support team immediately.",
  },
  {
    id: 6,
    category: "Orders",
    question: "What is your return and refund policy?",
    answer:
      "We offer a 14-day hassle-free return policy. If you are not satisfied with your purchase, you can initiate a return request for a full refund.",
  },
];

const categories = ["All", "Shipping", "Payment", "Orders"];

export default function FaqPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openId, setOpenId] = useState(null);

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = faqData.filter((faq) => {
    const matchesCategory =
      selectedCategory === "All" || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 selection:bg-orange-500 selection:text-white">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header & Search */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-semibold cursor-default">
            <HelpCircle
              className="w-4 h-4 animate-spin"
              style={{ animationDuration: "3s" }}
            />
            <span>Help Center</span>
          </div>
          <h1 className="text-[20px] sm:text-[30px] font-semibold text-slate-900 tracking-tight">
            Frequently Asked <span className="text-orange-500">Questions</span>
          </h1>
          <p className="text-slate-600 max-w-xl mx-auto text-[15px] sm:text-[20px]">
            Have questions? We&apos;re here to help. Search for your queries or
            browse through our most popular FAQs below.
          </p>

          {/* Search Input */}
          <div className="relative max-w-xl mx-auto pt-4">
            <Search className="absolute left-4 top-11 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 text-slate-800 placeholder-slate-400"
            />
          </div>
        </div>

        {/* Categories Tabs */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/20 scale-105"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion FAQs List */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="text-lg font-bold text-slate-900 pr-4">
                      {faq.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center bg-slate-50 transition-transform duration-300 ${
                        isOpen
                          ? "rotate-180 bg-orange-100 text-orange-600"
                          : "text-slate-400"
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  <div
                    className={`px-6 transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-48 pb-6 opacity-100" : "max-h-0 opacity-0"
                    } overflow-hidden`}
                  >
                    <p className="text-slate-600 leading-relaxed border-t border-slate-50 pt-4 text-sm sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-100 space-y-3">
              <p className="text-slate-500 font-medium">
                No results found for your search.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="text-orange-500 font-semibold text-sm hover:underline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <div className="bg-orange-500/100 from-slate-900 to-slate-800 text-white rounded-3xl p-8 sm:p-10 text-center space-y-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1">
            <h3 className="text-xl font-bold text-black opacity-[0.7]">
              Still have questions?
            </h3>
            <p className="text-yellow-500\20 text-md font-medium">
              Can&apos;t find the answer you&apos;re looking for? Please chat
              with our team.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-gray-200 hover:bg-gray-300 text-orange-500 font-semibold sm:font-bold rounded-xl transition-all duration-300 shadow-md hover:scale-105 whitespace-nowrap text-sm"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Contact Support</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
