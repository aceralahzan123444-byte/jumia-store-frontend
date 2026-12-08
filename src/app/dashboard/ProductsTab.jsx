import { getImageUrl } from "@/components/GetImageUrl";
import { ChevronLeft, ChevronRight, Pencil, Plus, Trash2 } from "lucide-react";
/* eslint-disable @next/next/no-img-element */
const ITEMS_PER_PAGE = 5;
export default function ProductsTab({
  activeTab,
  filteredProducts,
  openAddProductModal,
  openEditProductModal,
  handleDeleteProduct,
  currentPage,
  setCurrentPage,
}) {
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );
  return (
    <>
      {activeTab === "products" && (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-bold text-slate-900">
              Products Catalog ({filteredProducts.length})
            </h2>
            <button
              onClick={openAddProductModal}
              className="flex items-center gap-2 bg-[#ff8716] hover:bg-[#e26e02] text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition"
            >
              <Plus size={18} />
              <span>Add Product</span>
            </button>
          </div>

          <div className="space-y-3 sm:hidden">
            {paginatedProducts.map((prod) => {
              const imgUrl = prod.imageurl || prod.product_imageurl || "";
              const productName = prod.name || prod.product_name || "";
              const priceVal = Number(
                prod.price || prod.product_price || 0,
              ).toFixed(2);
              const oldPriceVal = prod.old_price || prod.product_old_price;

              return (
                <div
                  key={prod.id}
                  className="bg-orange-500/20 border border-orange-100/90 rounded-2xl p-4 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={`${getImageUrl(imgUrl)}`}
                        alt={productName}
                        className="w-12 h-12 rounded-xl object-contain p-1 border border-slate-100 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-slate-800 text-sm line-clamp-2 break-words">
                          {productName}
                        </p>
                        <p className="text-xs text-slate-400 line-clamp-2 break-words">
                          ID: #{prod.id}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditProductModal(prod)}
                        className="p-2 text-blue-600 bg-white hover:bg-blue-50 border border-slate-100 rounded-lg transition"
                        title="Edit"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(prod.id)}
                        className="p-2 text-red-500 bg-white hover:bg-red-50 border border-slate-100 rounded-lg transition"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-orange-100/80 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 font-medium">Price:</span>
                      <span className="font-bold text-[#ff8716] text-sm">
                        ${priceVal}
                      </span>
                      {oldPriceVal && (
                        <span className="text-slate-400 line-through">
                          ${Number(oldPriceVal).toFixed(2)}
                        </span>
                      )}
                    </div>

                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold  text-slate-700 border border-slate-100">
                      Stock: {prod.stock ?? "In Stock"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden sm:block overflow-x-auto">
            <div className="w-full text-left border-collapse">
              <div>
                <ul className="md:font-bold font-extrabold border-b border-slate-100 text-xs md:text-md text-slate-800 uppercase flex items-center justify-between gap-2 lg:gap-4">
                  <li className="py-3 px-2 lg:px-4 text-left flex-1 min-w-0">
                    Product
                  </li>
                  <li className="py-3 px-2 lg:px-4 w-20 lg:w-28 shrink-0">
                    Price
                  </li>
                  <li className="py-3 px-2 lg:px-4 w-20 lg:w-28 text-center shrink-0">
                    Old Price
                  </li>
                  <li className="py-3 px-2 lg:px-4 w-20 lg:w-28 text-center shrink-0">
                    Stock
                  </li>
                  <li className="py-3 px-2 lg:px-4 w-20 lg:w-28 text-right shrink-0">
                    Actions
                  </li>
                </ul>
              </div>

              <div className="flex flex-col items-center justify-center gap-2 text-sm">
                {paginatedProducts.map((prod) => {
                  const imgUrl = prod.imageurl || prod.product_imageurl || "";
                  return (
                    <div
                      key={prod.id}
                      className="flex flex-row items-center justify-between gap-2 lg:gap-4 w-full rounded-xl"
                    >
                      <div className="py-2.5 lg:py-3 px-2 lg:px-4 flex items-center gap-2.5 lg:gap-3 flex-1 min-w-0">
                        <img
                          src={getImageUrl(imgUrl)}
                          alt={prod.name}
                          className="w-10 h-10 lg:w-11 lg:h-11 rounded-xl object-contain bg-slate-50 p-1 border border-slate-100 shrink-0"
                        />
                        <div className="min-w-0">
                          <p
                            className="font-semibold text-slate-800 line-clamp-2 break-words"
                            title={prod.name || prod.product_name}
                          >
                            {prod.name || prod.product_name}
                          </p>
                          <p className="text-xs text-slate-400 line-clamp-2 break-words">
                            ID: #{prod.id}
                          </p>
                        </div>
                      </div>

                      <div className="py-2.5 lg:py-3 px-2 lg:px-4 w-20 lg:w-28 shrink-0 font-bold text-slate-800">
                        $
                        {Number(prod.price || prod.product_price || 0).toFixed(
                          2,
                        )}
                      </div>

                      <div className="py-2.5 lg:py-3 px-2 lg:px-4 w-20 lg:w-28 shrink-0 text-slate-800 line-through text-center">
                        {prod.old_price
                          ? `$${Number(prod.old_price).toFixed(2)}`
                          : "-"}
                      </div>

                      <div className="py-2.5 lg:py-3 px-2 lg:px-4 w-20 lg:w-28 shrink-0 text-center">
                        <span className="px-2 lg:px-2.5 py-1 rounded-full text-xs font-semibold border border-white text-slate-700">
                          {prod.stock ?? "In Stock"}
                        </span>
                      </div>

                      <div className="py-2.5 lg:py-3 px-2 lg:px-4 w-20 lg:w-28 shrink-0 text-right flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEditProductModal(prod)}
                          className="p-1.5 lg:p-2 text-blue-600 bg-white hover:bg-blue-50 rounded-lg transition"
                          title="Edit"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(prod.id)}
                          className="p-1.5 lg:p-2 text-red-500 bg-white hover:bg-red-50 rounded-lg transition"
                          title="Delete"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredProducts.length > ITEMS_PER_PAGE && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <p className="text-xs text-slate-500 font-medium text-center sm:text-left">
                Showing{" "}
                <span className="font-bold text-slate-800">
                  {startIndex + 1}
                </span>{" "}
                -{" "}
                <span className="font-bold text-slate-800">
                  {Math.min(
                    startIndex + ITEMS_PER_PAGE,
                    filteredProducts.length,
                  )}
                </span>{" "}
                of{" "}
                <span className="font-bold text-slate-800">
                  {filteredProducts.length}
                </span>{" "}
                products
              </p>

              <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 max-w-full">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(1, prev - 1))
                  }
                  disabled={safePage === 1}
                  aria-label="Previous page"
                  className="flex items-center gap-0.5 sm:gap-1 px-2 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold border border-slate-200 text-slate-600 hover:bg-orange-50 hover:text-[#ff8716] hover:border-[#ff8716] disabled:opacity-40 disabled:pointer-events-none transition"
                >
                  <ChevronLeft size={14} className="shrink-0" />
                  <span className="hidden xs:inline sm:inline">Prev</span>
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl text-xs font-bold transition ${
                        safePage === pageNum
                          ? "bg-[#ff8716] text-white shadow-xs"
                          : "bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-[#ff8716]"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ),
                )}

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                  }
                  disabled={safePage === totalPages}
                  aria-label="Next page"
                  className="flex items-center gap-0.5 sm:gap-1 px-2 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold border border-slate-200 text-slate-600 hover:bg-orange-50 hover:text-[#ff8716] hover:border-[#ff8716] disabled:opacity-40 disabled:pointer-events-none transition"
                >
                  <span className="hidden xs:inline sm:inline">Next</span>
                  <ChevronRight size={14} className="shrink-0" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
