import {
  ShoppingBag,
  Package,
  Users,
  DollarSign,
  TrendingUp,
  Radio,
} from "lucide-react";
export default function Overview({
  stats,
  activeTab,
  products,
  orders,
  getCustomerName,
  getStatusBadge,
  setActiveTab,
}) {
  return (
    <>
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {/* Total Sales */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50/60 p-5 rounded-2xl border border-orange-100 flex items-center justify-between">
              <div>
                <p className="text-dm font-semibold text-slate-500">
                  Total Sales
                </p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">
                  $
                  {stats.totalSales.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </h3>
                <span className="flex justify-center items-center gap-2 mt-2 text-[15px] font-bold text-orange-500 rounded-full">
                  <button>
                    <Radio color="red" />
                  </button>
                  Live Revenue
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-gray-600">
                <DollarSign size={22} />
              </div>
            </div>

            {/* Total Orders */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-md font-semibold text-slate-500">
                  Total Orders
                </p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">
                  {stats.totalOrders}
                </h3>
                <span className="inline-block mt-2 text-ms font-medium text-orange-500">
                  All customer orders
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-700 flex items-center justify-center">
                <ShoppingBag size={22} />
              </div>
            </div>

            {/* Total Products */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-md font-semibold text-slate-500">
                  Total Products
                </p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">
                  {stats.totalProducts}
                </h3>
                <span className="inline-block mt-2 text-md font-medium text-orange-500">
                  Active in catalog
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-700 flex items-center justify-center">
                <Package size={22} />
              </div>
            </div>

            {/* Total Customers */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-md font-semibold text-slate-500">
                  Total Customers
                </p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">
                  {stats.totalCustomers}
                </h3>
                <span className="inline-block mt-2 text-md font-medium text-orange-500">
                  Registered users
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-700 flex items-center justify-center">
                <Users size={22} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Revenue Analytics */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 space-y-5">
              <div className="flex sm:flex-row sm:items-center flex-col items:start justify-between gap-3">
                <div className="bg-gradient-to-r from-yellow-100/30 to-orange-500 p-2 rounded-md">
                  <h3 className="font-bold text-slate-900 sm:text-lg text-sm">
                    Revenue Analytics
                  </h3>
                  <p className="sm:text-md text-xs font-semibold text-orange-500">
                    Sales distribution across{" "}
                    <span className="text-black font-extrabold sm:text-lg text-xs">
                      Recent Dates
                    </span>
                  </p>
                </div>
                <span className="px-3 py-1 bg-[#ff8716] text-white text-sm sm:text-md font-semibold rounded-lg flex items-center gap-1">
                  <TrendingUp className="sm:w-5 sm:h-5 w-4 h-4" /> Recent Sales
                </span>
              </div>

              {stats.chartData.length === 0 ? (
                <div className="h-48 flex items-center justify-center text-slate-400 text-md font-bold">
                  No sufficient sales data to display the chart yet
                </div>
              ) : (
                <div className="h-56 flex items-center justify-end gap-3 pt-6 px-3 border-b border-slate-100">
                  {stats.chartData.map((item, idx) => {
                    const maxVal = Math.max(
                      ...stats.chartData.map((d) => d.amount),
                      1,
                    );
                    const heightPercent = Math.max(
                      Math.min(Math.round((item.amount / maxVal) * 100), 100),
                      15,
                    );

                    return (
                      <div
                        key={idx}
                        className="flex flex-col items-center justify-end h-full flex-1 max-w-[90px] gap-1.5"
                      >
                        <span className="text-sm font-bold text-slate-700 text-center">
                          ${item.amount.toFixed(0)}
                        </span>
                        <TrendingUp
                          size={14}
                          className="text-orange-500 shrink-0"
                        />
                        <div className="w-full flex-1 flex items-end justify-center">
                          <div
                            style={{ height: `${heightPercent}%` }}
                            className="w-full max-w-[44px] bg-gradient-to-t from-[#ff8716] to-orange-400 rounded-t-xl transition-all duration-300 shadow-sm"
                          />
                        </div>
                        <span className="text-xs sm:text-sm text-orange-500 font-semibold text-center">
                          {item.date}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Categories */}
            <div className="bg-white p-6 rounded-2xl space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900">Categories</h3>
                <button
                  onClick={() => setActiveTab("categories")}
                  className="text-md text-[#ff8716] font-bold hover:underline"
                >
                  Manage
                </button>
              </div>

              <div className="space-y-4">
                {stats.categoryCounts.slice(0, 5).map((cat, idx) => {
                  const percent =
                    products.length > 0
                      ? Math.round((cat.count / products.length) * 100)
                      : 0;
                  return (
                    <div
                      key={idx}
                      className="space-y-1.5 xl:text-lg lg:text-[13px] w-full"
                    >
                      <div className="flex justify-between font-bold">
                        <span className="text-slate-700">{cat.name}</span>
                        <span className="text-slate-500">
                          {cat.count} items ({percent}%)
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full ">
                        <div
                          style={{ width: `${percent}%` }}
                          className="h-full bg-[#ff8716] rounded-full"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/*  Recent Orders */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-4">
            <div className="p-2 rounded-md bg-gradient-to-l from-yellow-100/30 to-orange-500 flex flex-row items-center gap-2.5 justify-between">
              <h3 className="font-extrabold text-slate-900 text-xs sm:text-lg">
                Recent Orders
              </h3>
              <div className="sm:hidden border-l-[5px] border-black h-[35px] rounded-full">
                {""}
              </div>
              <button
                onClick={() => setActiveTab("orders")}
                className="text-xs sm:text-lg font-extrabold text-[#ff8716] hover:underline"
              >
                View All Orders
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-400 text-md text-slate-400 uppercase">
                    <th className="py-3 px-4">Order ID</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Total</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {orders.slice(-5).map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/60">
                      <td
                        className="py-3.5 px-4 font-bold text-slate-800"
                        title={order.id}
                      >
                        #{String(order.id).slice(0, 8)}
                      </td>
                      <td className="py-3.5 px-4 text-slate-800 font-bold text-[15px] sm:text-[18px] md:text-[20px]">
                        {getCustomerName(order)}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#ff8716]">
                        $
                        {Number(
                          order.totalprice || order.total_price || 0,
                        ).toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(
                            order.status,
                          )}`}
                        >
                          {order.status || "Pending"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-md text-slate-400 font-semibold">
                        {order.createdat || order.created_at
                          ? new Date(
                              order.createdat || order.created_at,
                            ).toLocaleDateString()
                          : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
