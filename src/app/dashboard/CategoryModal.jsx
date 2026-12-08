import { X } from "lucide-react";

export default function CategoryModal({
  editingCategory,
  editCategoryName,
  setEditCategoryName,
  setEditingCategory,
  handleUpdateCategory,
  updatingCategory,
}) {
  return (
    <>
      {editingCategory && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                Edit Category
              </h3>
              <button
                type="button"
                onClick={() => {
                  setEditingCategory(null);
                  setEditCategoryName("");
                }}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdateCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Category Name
                </label>
                <input
                  type="text"
                  required
                  value={editCategoryName}
                  onChange={(e) => setEditCategoryName(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#ff8716]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingCategory(null);
                    setEditCategoryName("");
                  }}
                  className="px-4 py-2.5 bg-slate-100 text-slate-600 rounded-xl text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updatingCategory}
                  className="px-6 py-2.5 bg-[#ff8716] hover:bg-[#e26e02] text-white rounded-xl text-sm font-semibold shadow-sm transition disabled:opacity-50"
                >
                  {updatingCategory ? "Saving..." : "Update Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
