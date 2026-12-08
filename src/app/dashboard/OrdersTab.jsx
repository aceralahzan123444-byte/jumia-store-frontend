import { Trash2, ArrowDown, ChevronDown } from "lucide-react";

export default function OrdersTab({
  filteredOrders,
  orderFilter,
  setOrderFilter,
  getCustomerName,
  handleStatusChange,
  activeTab,
  getStatusBadge,
  handleDeleteOrder,
  openDropdownId,
  setOpenDropdownId,
  isFilterOpen,
  setIsFilterOpen,
}) {
  const statuses = ["Pending", "Paid", "Delivered", "Cancelled"];
  const filterOptions = ["ALL", "Pending", "Paid", "Delivered", "Cancelled"];
  return (
    <>
      {activeTab === "orders" && (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-bold text-slate-900">
              Manage Orders ({filteredOrders.length})
            </h2>
            <div className="relative sm:hidden w-40">
              <button
                type="button"
                onClick={() => setIsFilterOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700"
              >
                <span>
                  Filter:{" "}
                  <strong className="text-[#ff8716]">{orderFilter}</strong>
                </span>
                <ChevronDown
                  size={15}
                  className={`text-slate-400 transition-transform duration-200 ${
                    isFilterOpen ? "rotate-180 text-[#ff8716]" : ""
                  }`}
                />
              </button>

              {isFilterOpen && (
                <div className="absolute right-0 mt-1.5 w-40 bg-white border border-slate-100 rounded-xl shadow-lg py-1 z-40">
                  {filterOptions.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        setOrderFilter(st);
                        setIsFilterOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs font-semibold transition ${
                        orderFilter === st
                          ? "bg-[#ff8716] text-white"
                          : "text-slate-600 hover:bg-orange-50 hover:text-[#ff8716]"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden sm:flex flex-wrap gap-2">
              {filterOptions.map((st) => (
                <button
                  key={st}
                  onClick={() => setOrderFilter(st)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    orderFilter === st
                      ? "bg-[#ff8716] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px] sm:min-w-full">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-400 uppercase">
                  <th className="py-3 px-3">Order ID</th>
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Total Price</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3">Change Status</th>
                  <th className="py-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredOrders.map((order) => {
                  const currentStatus = order.status || "Pending";
                  const isOpen = openDropdownId === order.id;

                  return (
                    <tr key={order.id} className="hover:bg-slate-50/60">
                      <td
                        className="py-3.5 px-3 font-bold text-slate-800 text-xs sm:text-sm"
                        title={order.id}
                      >
                        #{String(order.id).slice(0, 8)}
                      </td>
                      <td className="py-3.5 px-3 text-slate-800 font-semibold text-xs sm:text-sm">
                        {getCustomerName(order)}
                      </td>
                      <td className="py-3.5 px-3 font-bold text-[#ff8716] text-xs sm:text-sm">
                        $
                        {Number(
                          order.totalprice || order.total_price || 0,
                        ).toFixed(2)}
                      </td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(
                            order.status,
                          )}`}
                        >
                          {currentStatus}
                        </span>
                      </td>

                      {/* Custom Dropdown for Change Status */}
                      <td className="py-3.5 px-3 relative">
                        <div
                          onClick={() =>
                            setOpenDropdownId(isOpen ? null : order.id)
                          }
                          className={`bg-white border rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-700 flex items-center justify-between gap-2 cursor-pointer w-28 sm:w-32 shadow-2xs transition select-none ${
                            isOpen
                              ? "border-[#ff8716] ring-2 ring-orange-100"
                              : "border-slate-200 hover:border-[#ff8716]"
                          }`}
                        >
                          <span className="truncate">{currentStatus}</span>
                          <ArrowDown
                            size={14}
                            className={`text-slate-400 transition-transform duration-200 shrink-0 ${
                              isOpen ? "rotate-180 text-[#ff8716]" : ""
                            }`}
                          />
                        </div>

                        {isOpen && (
                          <div className="absolute top-full left-0 mt-1 w-32 bg-white border border-slate-100 rounded-xl shadow-2xl z-[999] animate-in fade-in zoom-in-95 duration-150">
                            {statuses.map((st) => (
                              <div
                                key={st}
                                onClick={() => {
                                  handleStatusChange(order.id, st);
                                  setOpenDropdownId(null);
                                }}
                                className={`px-4 py-2 text-xs font-medium cursor-pointer transition capitalize ${
                                  currentStatus.toLowerCase() ===
                                  st.toLowerCase()
                                    ? "bg-[#ff8716] text-white font-semibold"
                                    : "text-slate-700 hover:bg-orange-50 hover:text-[#ff8716]"
                                }`}
                              >
                                {st}
                              </div>
                            ))}
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-3 text-right">
                        <button
                          onClick={() => handleDeleteOrder(order.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                          title="Delete Order"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
