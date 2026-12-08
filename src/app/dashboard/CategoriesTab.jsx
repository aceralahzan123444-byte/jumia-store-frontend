import { Pencil, Trash2 } from "lucide-react";

export default function CategoriesTab({
  activeTab,
  handleAddCategory,
  newCategoryName,
  setNewCategoryName,
  onOpenEditCategory,
  handleDeleteCategory,
  filteredCategories,
  newSlugName,
  setNewSlugName,
}) {
  return (
    <>
      {activeTab === "categories" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 h-fit space-y-4">
            <h3 className="font-bold text-slate-900">Add New Category</h3>
            <form onSubmit={handleAddCategory} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Category name (e.g. Mobiles)"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#ff8716]"
              />
              <input
                type="text"
                required
                placeholder="Category slug (e.g. mobiles)"
                value={newSlugName}
                onChange={(e) => setNewSlugName(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#ff8716]"
              />
              <button
                type="submit"
                className="w-full bg-[#ff8716] hover:bg-[#e26e02] text-white py-2.5 rounded-xl text-sm font-semibold transition"
              >
                Add Category
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4">
              All Categories ({filteredCategories.length})
            </h3>
            <div className="divide-y divide-slate-100">
              {filteredCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="py-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 truncate">
                      {cat.name}
                    </p>
                    <p className="text-xs text-slate-400">ID: #{cat.id}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenEditCategory(cat)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      title="Edit Category"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                      title="Delete Category"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
