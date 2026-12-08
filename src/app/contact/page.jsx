"use client";
import React, { useState } from "react";
import { Mail, Phone, Send, MessageCircle, CheckCircle2 } from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import ContactMessage from "@/api/contactMessageService";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await ContactMessage(formData);
      setMessage(response?.message || "Message sent successfully");

      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      console.log("Error sending message:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#ff8716] selection:text-white">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-[#ff8716] text-sm font-semibold">
            <Mail
              className="w-4 h-4 animate-spin"
              style={{ animationDuration: "3s" }}
            />
            <span>Get In Touch</span>
          </div>
          <h1 className="text-[20px] sm:text-[30px] font-semibold text-slate-950 tracking-tight">
            Contact <span className="text-[#ff8716]">Us</span>
          </h1>
          <p className="text-slate-600 text-[15px] sm:text-[20px] max-w-xl mx-auto">
            Have questions or feedback? Fill out the form below or reach out to
            us directly through our social channels and phone numbers.
          </p>
        </div>

        {/* Contact Form Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 sm:p-10">
          {isSubmitted && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <span>
                Thank you! Your message has been sent successfully. We will get
                back to you soon.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#ff8716] focus:ring-2 focus:ring-[#ff8716]/20 transition-all text-slate-800"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#ff8716] focus:ring-2 focus:ring-[#ff8716]/20 transition-all text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">
                Your Message / Note
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Write your message here..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#ff8716] focus:ring-2 focus:ring-[#ff8716]/20 transition-all text-slate-800 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#ff8716] hover:bg-[#e26e02] text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-[#ff8716]/20 active:scale-[0.98] disabled:opacity-50"
            >
              <Send className={`w-4 h-4 ${loading ? "animate-pulse" : ""}`} />
              <span>{loading ? "Sending Message..." : "Send Message"}</span>
            </button>
          </form>
        </div>

        {/* Social Links & Egyptian Phone Numbers Row */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left Side: Social Media Icons */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-slate-700 hidden sm:inline">
              Follow Us:
            </span>
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-black hover:text-yellow-500 transition-all shadow-sm"
              title="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center hover:bg-black hover:text-yellow-500 transition-all shadow-sm"
              title="Instagram"
            >
              <FaInstagram className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-black hover:text-yellow-500 transition-all shadow-sm"
              title="Facebook"
            >
              <FaFacebook className="w-5 h-5" />
            </a>
          </div>

          {/* Right Side: Egyptian Phone Numbers */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-slate-700 text-sm font-medium">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-orange-50 text-[#ff8716] flex items-center justify-center">
                <Phone className="w-4 h-4" />
              </div>
              <span>+20 105 552 2341</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-orange-50 text-[#ff8716] flex items-center justify-center">
                <Phone className="w-4 h-4" />
              </div>
              <span>+20 112 345 6789</span>
            </div>
          </div>
        </div>

        {/* Simple Footer */}
        <footer className="text-center text-sm text-slate-500 py-4 border-t border-slate-200">
          <p>
            &copy; {new Date().getFullYear()} E-Commerce Store. All rights
            reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
