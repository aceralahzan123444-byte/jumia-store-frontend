"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Phone } from "lucide-react";
import authService from "@/api/authService";
import { Skeleton } from "@mui/material";
import { useUser } from "@/context/UserContext";

export default function Page() {
  const [formatData, setformatData] = useState({
    email: "",
    username: "",
    password: "",
    phone_number: "",
  });
  const router = useRouter();
  const { registerUser } = useUser();
  const [error, seterror] = useState("");
  const [loading, setloading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    seterror("");
    setloading(true);

    try {
      const response = await authService.register(formatData);
      console.log("Success:", response);
      localStorage.setItem("isLoggedIn", "true");
      registerUser(response.user);
      router.push("/");
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || err.message || "An error occurred";
      console.log("Error:", errorMsg);
      seterror(errorMsg);
    } finally {
      setloading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-4 items-center justify-center">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} aria-label="Loading…" />
        ))}
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center bg-gray-50 py-8 px-4 sm:px-4 lg:px-5">
      <div className="max-w-lg w-full space-y-6 bg-yellow-50 p-8 rounded-xl shadow-[0px_0px_10px_0px_#ff8610]">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Create an Account
          </h2>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded text-red-700 text-sm">
            <p>
              {typeof error === "string"
                ? error
                : error?.message || "An error occurred, please try again later"}
            </p>
          </div>
        )}

        <form className="space-y-4" onSubmit={handleRegister}>
          {/* UserName */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <User size={18} />
              </div>
              <input
                type="text"
                name="username"
                required
                value={formatData.username}
                onChange={(e) =>
                  setformatData({ ...formatData, username: e.target.value })
                }
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#ff8716] focus:border-transparent text-sm"
                placeholder="username"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Mail size={18} />
              </div>
              <input
                type="email"
                name="email"
                required
                value={formatData.email}
                onChange={(e) =>
                  setformatData({ ...formatData, email: e.target.value })
                }
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#ff8716] focus:border-transparent text-sm"
                placeholder="name@example.com"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Phone size={18} />
              </div>
              <input
                type="tel"
                name="phone_number"
                maxLength={11}
                required
                value={formatData.phone_number}
                onChange={(e) =>
                  setformatData({ ...formatData, phone_number: e.target.value })
                }
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#ff8716] focus:border-transparent text-sm"
                placeholder="01234567890"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Lock size={18} />
              </div>
              <input
                type="password"
                name="password"
                required
                value={formatData.password}
                onChange={(e) =>
                  setformatData({ ...formatData, password: e.target.value })
                }
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#ff8716] focus:border-transparent text-sm"
                placeholder="••••••••"
              />
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Must contain at least 8 characters, an uppercase letter, a
              lowercase letter, a number, and a special character.
            </p>
          </div>

          {/* Submit Button  */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#ff8716] hover:bg-[#e26e02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ff8716] transition-colors disabled:opacity-50"
            >
              {loading ? <Skeleton size={20} color="inherit" /> : "Register"}
            </button>
          </div>
        </form>
        {/* Login in router */}
        <div className="text-center pt-2">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <a
              href="/login"
              className="font-medium text-[#ff8716] hover:text-[#e26e02] transition-colors"
            >
              Log In
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
