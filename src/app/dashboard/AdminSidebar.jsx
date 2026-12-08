import { useState } from "react";
import {
  ArrowLeft,
  LayoutDashboard,
  ShoppingBag,
  Package,
  Tags,
  Users,
  ChevronDown,
} from "lucide-react";

export default function AdminSidebar({
  activeTab,
  setActiveTab,
  orders,
  products,
}) {
  const navItems = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboard },
    { id: "orders", label: "Orders", icon: ShoppingBag, badge: orders.length },
    {
      id: "products",
      label: "Products",
      icon: Package,
      badge: products.length,
    },
    { id: "categories", label: "Categories", icon: Tags },
    { id: "customers", label: "Customers", icon: Users },
  ];
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const activeItem =
    navItems.find((item) => item.id === activeTab) || navItems[0];
  const ActiveIcon = activeItem.icon;
  return (
    <aside className="w-full lg:w-64 p-5 flex flex-col justify-between shrink-0">
      <div className="space-y-8">
        <div className="flex items-center gap-3 px-2">
          <div className="w-9 h-9 rounded-xl bg-[#ff8716] flex items-center justify-center text-white font-extrabold text-lg shadow-sm shadow-orange-500/30">
            D
          </div>
          <div>
            <span className="font-extrabold text-lg text-slate-900 tracking-tight">
              <span className="text-[#ff8716]">Admin</span>
            </span>
            <p className="text-[11px] text-slate-400 font-medium">
              Control Panel
            </p>
          </div>
        </div>

        <div className="relative lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white border border-orange-200 text-slate-800 font-semibold text-sm shadow-2xs"
          >
            <div className="flex items-center gap-2.5">
              <span className="p-1.5 rounded-lg bg-[#ff8716] text-white">
                <ActiveIcon size={16} />
              </span>
              <span>{activeItem.label}</span>
              {activeItem.badge !== undefined && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-orange-50 text-[#ff8716] font-bold">
                  {activeItem.badge}
                </span>
              )}
            </div>
            <ChevronDown
              size={18}
              className={`text-slate-500 transition-transform duration-200 ${
                isMobileOpen ? "rotate-180 text-[#ff8716]" : ""
              }`}
            />
          </button>

          {isMobileOpen && (
            <div className="mt-2 bg-white border border-slate-100 rounded-xl shadow-lg p-1.5 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMobileOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#ff8716] text-white"
                        : "text-slate-600 hover:bg-orange-50/70 hover:text-slate-900"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon size={17} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge !== undefined && (
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <nav className="hidden lg:flex lg:flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-[#ff8716] text-white shadow-md shadow-orange-500/20"
                    : "text-slate-500 hover:bg-orange-50/60 hover:text-slate-800"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="hidden lg:block pt-6  border-t-[5px] border-orange-400">
        <button
          onClick={() => router.push("/")}
          className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#ff8716] hover:bg-orange-50 rounded-xl transition"
        >
          <ArrowLeft size={16} />
          <span>Back to Store</span>
        </button>
      </div>
    </aside>
  );
}
