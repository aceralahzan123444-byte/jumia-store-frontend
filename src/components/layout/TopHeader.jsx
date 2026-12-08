/* eslint-disable @next/next/no-location-assign-relative-destination */
/* eslint-disable @next/next/no-img-element */
"use client";
// The Imports
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import categoryService from "../../api/categoryService";
import productService from "../../api/productService";
import {
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X,
  LogIn,
  UserPlus,
  ArrowDown,
  User,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { useWishlist } from "../../context/WishListContext";
import { useCart } from "@/context/CartContext";
import { useUser } from "@/context/UserContext";
import { usePathname } from "next/navigation";
import { Skeleton } from "@mui/material";
import { getImageUrl } from "@/components/GetImageUrl";

export default function TopHeader() {
  // Router Hook for make a new url with search params
  const router = useRouter();

  // Wishlist Hook for get wishlist
  const { wishlist } = useWishlist();

  // PathName to read the path url
  const pathname = usePathname();

  // User Hook to Know the user role
  const { user, loading, logoutUser } = useUser();

  // Cart Hook for get Cart
  const { Cart } = useCart();

  // Search Params Hook for get search params from url
  const SearchParams = useSearchParams();

  // Search Params Value got it from url
  const searchParamsUrl = SearchParams.get("search") || "";

  // Category Params Value got it from url
  const categoryParams = SearchParams.get("category") || "ALL Categories";

  // Categories State for get all categories
  const [categories, setCategories] = useState([]);

  // Custom Category Dropdown State
  const [isDropdownOpenCat, setIsDropdownOpenCat] = useState(false);

  // Mobile Categories Accordion State
  const [isMobileCatOpen, setIsMobileCatOpen] = useState(false);

  // Search State for get search value from url
  const [search, setSearch] = useState(searchParamsUrl);

  // Sidebar State for open and close sidebar
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Search Results State for get search results from the search bar
  const [searchResults, setSearchResults] = useState([]);

  // Dropdown State for open and close dropdown
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // All Products State for get all products
  const [allProducts, setAllProducts] = useState([]);

  // Form Ref to monitor the external clicks of the form And references
  const formref = useRef(null);

  // useEffect Hook for get search value from url
  useEffect(() => {
    const handleRouteChange = async () => {
      try {
        setSearch(SearchParams.get("search") || "");
      } catch (error) {
        console.log(error);
      }
    };
    handleRouteChange();
  }, [SearchParams]);

  // useEffect Hook for get all categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const [categoriesData, productsData] = await Promise.all([
          categoryService.getAllCategories(),
          productService.getAllProducts(),
        ]);
        setCategories(categoriesData || []);
        setAllProducts(productsData || []);
      } catch (error) {
        console.log("Error fetching data:", error.message);
      }
    };
    fetchCategories();
  }, []);

  // Handle Search Function for handle search params and category params in url and prevent default the form submit
  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    setIsDropdownOpen(false);
    const params = new URLSearchParams();
    params.set("search", search.trim());
    const matchedProduct = allProducts.find((p) =>
      p.name.toLowerCase().includes(search.trim().toLowerCase()),
    );
    const productCategory =
      matchedProduct?.category_name || matchedProduct?.category;
    if (productCategory) {
      params.set("category", productCategory);
    } else if (categoryParams && categoryParams !== "ALL Categories") {
      params.set("category", categoryParams);
    }
    router.push(`/search?${params.toString()}`);
  };

  // Handle Logut Function for handle logut button of the user
  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:8080/api/auth/logout",
        {},
        { withCredentials: true },
      );
    } catch (err) {
      console.log("Logout error:", err);
    } finally {
      logoutUser();
      window.location.href = "/";
    }
  };

  // Get the selected category object based on the categoryParams
  const selectedCategoryObj = categories.find(
    (cat) => String(cat.id) === String(categoryParams),
  );

  // Determine the display label for the category dropdown
  const displayCategoryLabel =
    categoryParams === "ALL Categories"
      ? "ALL Categories"
      : selectedCategoryObj?.name || categoryParams;

  // useEffect Hook for close dropdown when click outside of the dropdown
  useEffect(() => {
    const handleCloseDropdown = (e) => {
      if (formref.current && !formref.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("click", handleCloseDropdown);
    return () => {
      document.removeEventListener("click", handleCloseDropdown);
    };
  }, []);

  const closeMobileMenu = () => {
    setIsMobileCatOpen(false);
    setIsSidebarOpen(false);
  };

  return (
    <div className="container flex flex-col lg:flex-row justify-between items-center gap-4 px-4 py-3 mx-auto">
      <div className="flex flex-row justify-between items-center w-full lg:w-auto">
        {/* Logo */}
        <Link href="/" className="w-[140px] md:w-[180px]">
          <img
            className="cursor-pointer"
            src={getImageUrl("New-Logo.png")}
            alt="logo"
            width={180}
            height={50}
          />
        </Link>

        {/* Cart and Favourite Icons */}
        <div className="lg:hidden flex flex-row justify-between items-center gap-6">
          <Link href="/wishlist" className="relative cursor-pointer">
            {/* Heart Icon */}
            <Heart className="text-gray-800 hover:text-[#ff8716] transition text-2xl" />
            {/* Heart Count */}
            <span className="absolute -top-2 -right-2 bg-[#ff8716] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {wishlist.length}
            </span>
          </Link>
          <Link href="/cart" className="relative cursor-pointer">
            {/* Shopping Cart Icon */}
            <ShoppingCart className="text-gray-800 hover:text-[#ff8716] transition text-2xl" />
            {/* Shopping Cart Count */}
            <span className="absolute -top-2 -right-2 bg-[#ff8716] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {(Array.isArray(Cart) ? Cart : Cart?.cart || []).length}
            </span>
          </Link>
        </div>
      </div>

      <div className="flex items-center justify-between w-full lg:w-auto lg:flex-1 py-3 px-2 gap-2">
        {/* Menu Icon */}
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden text-white bg-[#ff8716] shadow-[0_0_10px_0] shadow-gray-500 rounded-sm hover:bg-[#e26e02]"
          aria-label="Open Menu"
        >
          <Menu size={40} />
        </button>

        {/* Search Bar & Categories */}
        <form
          ref={formref}
          onSubmit={handleSearch}
          className="bg-[#f3f3f3] flex-1 min-w-0 max-w-[610px] h-[48px] md:h-[55px] flex items-center rounded-sm relative mx-2 md:mx-4"
        >
          {/* Custom Categories Dropdown */}
          <div className="relative border-r border-gray-300 h-full hidden sm:flex items-center px-3 lg:px-5 select-none">
            <div
              onClick={() => setIsDropdownOpenCat(!isDropdownOpenCat)}
              className="h-full text-gray-400 rounded-sm p-1 flex items-center justify-between gap-2 cursor-pointer w-[150px] md:w-[180px] text-sm capitalize"
            >
              <span className="truncate font-bold">{displayCategoryLabel}</span>
              <span
                className={`text-xs transition-transform duration-200 ${isDropdownOpenCat ? "rotate-180" : ""}`}
              >
                <ArrowDown size={20} />
              </span>
            </div>

            <div
              className={`absolute top-full left-0 w-[200px] bg-white border border-gray-200 rounded shadow-xl z-50 mt-1 max-h-[300px] overflow-y-auto transition-all duration-200 ease-out transform origin-top ${
                isDropdownOpenCat
                  ? "opacity-100 scale-100 visible"
                  : "opacity-0 scale-95 invisible pointer-events-none"
              }`}
            >
              <div
                onClick={() => {
                  setIsDropdownOpenCat(false);
                  router.push(
                    search.trim()
                      ? `/search?search=${encodeURIComponent(search.trim())}`
                      : "/",
                  );
                }}
                className={`px-4 py-2.5 text-sm cursor-pointer transition capitalize ${
                  categoryParams === "ALL Categories"
                    ? "bg-[#ff8716] text-white font-medium"
                    : "hover:bg-orange-50 hover:text-[#ff8716]"
                }`}
              >
                ALL Categories
              </div>
              {categories.map((category) => {
                const isSelected =
                  String(categoryParams) === String(category.id);
                return (
                  <div
                    key={category.id}
                    onClick={() => {
                      setIsDropdownOpenCat(false);
                      const params = new URLSearchParams();
                      params.set("category", category.id);
                      if (search.trim()) params.set("search", search.trim());
                      router.push(`/search?${params.toString()}`);
                    }}
                    className={`px-4 py-2.5 text-sm cursor-pointer transition capitalize border-t border-gray-100 ${
                      isSelected
                        ? "bg-[#ff8716] text-white font-medium"
                        : "hover:bg-orange-50 hover:text-[#ff8716]"
                    }`}
                  >
                    {category.name}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Search Bar */}
          <input
            onChange={(e) => {
              const value = e.target.value;
              setSearch(value);
              if (value.trim().length > 1) {
                setIsDropdownOpen(true);
                const filteredData = allProducts.filter((product) =>
                  product.name
                    .toLowerCase()
                    .includes(value.trim().toLowerCase()),
                );
                setSearchResults(filteredData);
              } else {
                setSearchResults([]);
                setIsDropdownOpen(false);
              }
            }}
            className="flex-1 h-full placeholder:text-gray-400 px-3 outline-none border-none ring-0 font-semibold text-[#121416] min-w-0 placeholder:text-[15px] sm:placeholder:text-[18px]"
            type="text"
            placeholder="Search for Products"
            value={search}
          />

          {/* Search Icon */}
          <button
            onClick={handleSearch}
            type="submit"
            className="bg-[#ff8716] shadow-[0_0_10px_0] shadow-gray-500 w-[50px] md:w-[60px] h-full flex items-center justify-center hover:bg-[#e26e02] transition rounded-sm"
          >
            <Search className="sm:w-6 sm:h-6 w-3 h-3 text-white" />
          </button>

          {/* Search Dropdown */}
          {isDropdownOpen && search.trim().length > 1 && (
            <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-b shadow-lg z-50 max-h-[350px] overflow-y-auto">
              {searchResults.length > 0 ? (
                searchResults.slice(0, 5).map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-3 p-3 hover:bg-gray-50 border-b border-gray-100 transition-colors"
                  >
                    <img
                      src={getImageUrl(product.imageurl)}
                      alt={product.name}
                      className="w-10 h-10 object-contain"
                    />
                    <div className="flex flex-col">
                      <span className="text-sm text-gray-800 font-medium line-clamp-1">
                        {product.name}
                      </span>
                      <span className="text-xs text-[#ff8716] font-bold">
                        ${Number(product.price).toFixed(2)}
                      </span>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="p-4 text-center text-sm text-gray-500">
                  No products found by {`"${search}"`}
                </div>
              )}
            </div>
          )}
        </form>

        {/* Cart and Favourite Icons */}
        <div className="hidden lg:flex flex-row justify-between items-center gap-6">
          <Link href="/wishlist" className="relative cursor-pointer">
            {/* Heart Icon */}
            <Heart className="text-gray-800 hover:text-[#ff8716] transition text-2xl" />
            {/* Heart Count */}
            <span className="absolute -top-2 -right-2 bg-[#ff8716] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {wishlist.length}
            </span>
          </Link>
          <Link href="/cart" className="relative cursor-pointer">
            {/* Shopping Cart Icon */}
            <ShoppingCart className="text-gray-800 hover:text-[#ff8716] transition text-2xl" />
            {/* Shopping Cart Count */}
            <span className="absolute -top-2 -right-2 bg-[#ff8716] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {(Array.isArray(Cart) ? Cart : Cart?.cart || []).length}
            </span>
          </Link>
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed inset-0 z-50 flex transition-opacity duration-300 ${
            isSidebarOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <div
            className="fixed inset-0 bg-black/30"
            onClick={closeMobileMenu}
          />
          <div
            className={`relative w-[180px] sm:w-[280px] backdrop-blur-md bg-white/95 h-full shadow-xl flex flex-col p-6 z-10 transition-transform duration-300 ease-out ${
              isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex items-center justify-between mb-8">
              <span className="font-bold text-lg text-[#121416]">Menu</span>
              <button
                type="button"
                onClick={closeMobileMenu}
                className="text-gray-500 hover:text-[#ff8716]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-5 text-base font-medium text-gray-700 mb-8">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className={`px-3 py-1.5 rounded-lg transition ${
                  pathname === "/"
                    ? "bg-[#ff8716] text-white"
                    : "hover:text-[#ff8716]"
                }`}
              >
                Home
              </Link>
              <Link
                href="/overview"
                onClick={closeMobileMenu}
                className={`px-3 py-1.5 rounded transition ${
                  pathname === "/overview"
                    ? "bg-[#ff8716] text-white"
                    : "hover:text-[#ff8716]"
                }`}
              >
                Overview
              </Link>
              <Link
                href="/faq"
                onClick={closeMobileMenu}
                className={`px-3 py-1.5 rounded transition ${
                  pathname === "/faq"
                    ? "bg-[#ff8716] text-white"
                    : "hover:text-[#ff8716]"
                }`}
              >
                FAQ
              </Link>
              <Link
                href="/recommended"
                onClick={closeMobileMenu}
                className={`px-3 py-1.5 rounded transition ${
                  pathname === "/recommended"
                    ? "bg-[#ff8716] text-white"
                    : "hover:text-[#ff8716]"
                }`}
              >
                Recommended
              </Link>
              <Link
                href="/contact"
                onClick={closeMobileMenu}
                className={`px-3 py-1.5 rounded transition ${
                  pathname === "/contact"
                    ? "bg-[#ff8716] text-white"
                    : "hover:text-[#ff8716]"
                }`}
              >
                Contact
              </Link>
              <Link
                href="/orders"
                onClick={closeMobileMenu}
                className={`${
                  !user || user?.role === "isAdmin"
                    ? "hidden"
                    : ` px-3 py-1.5 rounded-lg transition  ${
                        pathname === "/orders"
                          ? "bg-[#ff8716] text-white"
                          : "hover:text-[#ff8716]"
                      }`
                }`}
              >
                My Orders
              </Link>
              {user?.role === "isAdmin" && (
                <Link
                  href="/dashboard"
                  onClick={closeMobileMenu}
                  className={`px-3 py-1.5 rounded transition ${
                    pathname === "/dashboard"
                      ? "bg-[#ff8716] text-white"
                      : "hover:text-[#ff8716]"
                  }`}
                >
                  Dashboard
                </Link>
              )}

              {/* Categories Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setIsMobileCatOpen((prev) => !prev)}
                  className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg transition text-left ${
                    isMobileCatOpen ||
                    (pathname === "/search" &&
                      categoryParams !== "ALL Categories")
                      ? "bg-[#ff8716] text-white"
                      : "hover:text-[#ff8716]"
                  }`}
                >
                  <span>Categories</span>
                  <span
                    className={`text-xs transition-transform duration-200 ${
                      isMobileCatOpen ? "rotate-180" : ""
                    }`}
                  >
                    <ArrowDown size={16} />
                  </span>
                </button>

                {isMobileCatOpen && (
                  <div className="mt-2 ml-2 pl-3 border-l-2 border-[#ff8716]/40 flex flex-col gap-1 max-h-48 overflow-y-auto">
                    <button
                      type="button"
                      onClick={() => {
                        closeMobileMenu();
                        router.push(
                          search.trim()
                            ? `/search?search=${encodeURIComponent(search.trim())}`
                            : "/search",
                        );
                      }}
                      className={`text-left px-2.5 py-1.5 rounded text-sm transition capitalize ${
                        categoryParams === "ALL Categories"
                          ? "bg-orange-100 text-[#ff8716] font-bold"
                          : "text-gray-600 hover:bg-orange-50 hover:text-[#ff8716]"
                      }`}
                    >
                      ALL Categories
                    </button>

                    {categories.map((cat) => {
                      const isSelected =
                        String(categoryParams) === String(cat.id);
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            closeMobileMenu();
                            const params = new URLSearchParams();
                            params.set("category", cat.id);
                            if (search.trim())
                              params.set("search", search.trim());
                            router.push(`/search?${params.toString()}`);
                          }}
                          className={`text-left px-2.5 py-1.5 rounded text-sm transition capitalize ${
                            isSelected
                              ? "bg-orange-100 text-[#ff8716] font-bold"
                              : "text-gray-600 hover:bg-orange-50 hover:text-[#ff8716]"
                          }`}
                        >
                          {cat.name}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </nav>

            <div className="flex flex-col gap-3 mt-auto">
              {loading ? (
                <div className="flex items-center gap-3">
                  <Skeleton
                    variant="rectangular"
                    width={90}
                    height={38}
                    className="rounded"
                  />
                  <Skeleton
                    variant="rectangular"
                    width={90}
                    height={38}
                    className="rounded"
                  />
                </div>
              ) : user ? (
                <div className="flex items-center flex-col sm:flex-row gap-3">
                  <Link href={`/profile/${user?.id}`} onClick={closeMobileMenu}>
                    <span className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded text-sm font-medium flex items-center gap-2 transition cursor-pointer whitespace-nowrap">
                      <User className="w-4 h-4 text-[#ff8716]" />
                      My Account
                    </span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded text-sm font-medium flex items-center gap-2 transition whitespace-nowrap"
                  >
                    <span>Logout</span>
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center flex-col sm:flex-row gap-3">
                  <Link
                    href="/login"
                    onClick={closeMobileMenu}
                    className="bg-[#ff8716] hover:bg-[#e26e02] text-white px-4 xl:px-5 py-2 rounded text-sm font-medium flex items-center gap-2 transition whitespace-nowrap shrink-0"
                  >
                    <span>Login</span>
                    <LogIn className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/register"
                    onClick={closeMobileMenu}
                    className="bg-[#ff8716] hover:bg-[#e26e02] text-white px-4 xl:px-5 py-2 rounded text-sm font-medium flex items-center gap-2 transition whitespace-nowrap shrink-0"
                  >
                    <span>Sign Up</span>
                    <UserPlus className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
