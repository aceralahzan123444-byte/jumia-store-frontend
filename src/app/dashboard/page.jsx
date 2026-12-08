/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import React, { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ShieldAlert, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useUser } from "@/context/UserContext";
import productService from "@/api/productService";
import { getAllOrders, UpdateOrder, DeleteOrder } from "@/api/orderService";
import categoryService from "@/api/categoryService";
import userService from "@/api/userService";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import Overview from "./Overview";
import OrdersTab from "./OrdersTab";
import ProductsTab from "./ProductsTab";
import CategoriesTab from "./CategoriesTab";
import CustomersTab from "./CustomersTab";
import ProductModal from "./ProductModal";
import CategoryModal from "./CategoryModal";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useUser();

  const [activeTab, setActiveTab] = useState("overview");

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [orderFilter, setOrderFilter] = useState("ALL");

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: "",
    price: "",
    old_price: "",
    stock: "",
    category_id: "",
    description: "",
    image: null,
  });
  const [submitting, setSubmitting] = useState(false);

  const [newCategoryName, setNewCategoryName] = useState("");
  const [newSlugName , setNewSlugName] = useState("");
  const [editCategoryName, setEditCategoryName] = useState("");
  const [updatingCategory, setUpdatingCategory] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const getCustomerName = (order) => {
    if (order.username) return order.username;
    const userId = order.userid;
    const foundUser = users.find((u) => String(u.id) === String(userId));
    return foundUser
      ? foundUser.username
      : `User #${String(userId || "").slice(0, 6)}`;
  };

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (authLoading) return;
    if (!user || user.role !== "isAdmin") return;

    const fetchAllDashboardData = async () => {
      try {
        setDataLoading(true);
        const [productsRes, ordersRes, categoriesRes, usersRes] =
          await Promise.allSettled([
            productService.getAllProducts(),
            getAllOrders(),
            categoryService.getAllCategories(),
            userService.getAllUsers(),
          ]);

        if (productsRes.status === "fulfilled") {
          const pData = productsRes.value;
          setProducts(Array.isArray(pData) ? pData : pData?.product || []);
        }
        if (ordersRes.status === "fulfilled") {
          const oData = ordersRes.value;
          setOrders(
            Array.isArray(oData) ? oData : oData?.orders || oData?.order || [],
          );
        }
        if (categoriesRes.status === "fulfilled") {
          const cData = categoriesRes.value;
          setCategories(Array.isArray(cData) ? cData : cData?.category || []);
        }
        if (usersRes.status === "fulfilled") {
          const uData = usersRes.value;
          setUsers(Array.isArray(uData) ? uData : uData?.users || []);
        }
      } catch (error) {
        console.error("Dashboard fetch error:", error);
        showToast("Error loading dashboard data", "error");
      } finally {
        setDataLoading(false);
      }
    };

    fetchAllDashboardData();
  }, [user, authLoading]);

  const stats = useMemo(() => {
    const totalSales = orders.reduce((acc, order) => {
      const amount = Number(order.totalprice || order.total_price || 0);
      return acc + amount;
    }, 0);

    const salesByDateMap = {};
    orders.forEach((order) => {
      const rawDate = order.createdat;
      const dateStr = rawDate
        ? new Date(rawDate).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })
        : "Recent";
      salesByDateMap[dateStr] =
        (salesByDateMap[dateStr] || 0) + Number(order.totalprice || 0);
    });

    const chartData = Object.entries(salesByDateMap)
      .slice(-7)
      .map(([date, amount]) => ({ date, amount }));

    const categoryCounts = categories.map((cat) => {
      const count = products.filter((p) => {
        const prodCatId = p.foreignid;

        return (
          String(prodCatId) === String(cat.id) ||
          String(prodCatId).toLowerCase() === String(cat.name).toLowerCase()
        );
      }).length;

      return { name: cat.name, count };
    });

    return {
      totalSales,
      totalOrders: orders.length,
      totalProducts: products.length,
      totalCustomers: users.length,
      chartData,
      categoryCounts,
    };
  }, [orders, products, users, categories]);

  const filteredProducts = products.filter((p) =>
    (p.name || p.product_name || "")
      .toLowerCase()
      .startsWith(searchTerm.toLowerCase()),
  );

  const filteredOrders = orders.filter((o) => {
    const customerName = getCustomerName(o).toLowerCase();
    const matchesSearch =
      String(o.id).toLowerCase().startsWith(searchTerm.toLowerCase()) ||
      customerName.startsWith(searchTerm.toLowerCase());
    const matchesStatus =
      orderFilter === "ALL" ||
      (o.status || "Pending").toLowerCase() === orderFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const filteredCategories = categories.filter((c) =>
    c.name.toLowerCase().startsWith(searchTerm.toLowerCase()),
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [filteredProducts.length, activeTab]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f9fb]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ff8716]"></div>
      </div>
    );
  }

  if (!user || user.role !== "isAdmin") {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-[#f8f9fb] px-4 text-center">
        <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 max-w-md space-y-5">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto">
            <ShieldAlert size={34} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Access Denied</h1>
          <p className="text-slate-500 text-sm">
            Sorry, this page is restricted to administrators only.
          </p>
          <button
            onClick={() => router.replace("/")}
            className="w-full py-3 bg-[#ff8716] hover:bg-[#e26e02] text-white font-semibold rounded-xl transition flex items-center justify-center gap-2"
          >
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    );
  }

  const openEditCategoryModal = (cat) => {
    setEditingCategory(cat);
    setEditCategoryName(cat.name || "");
  };

  const openAddProductModal = () => {
    setEditingProduct(null);
    setProductForm({
      name: "",
      price: "",
      old_price: "",
      stock: "10",
      category_id: categories[0]?.id || "",
      description: "",
      image: null,
    });
    setIsProductModalOpen(true);
  };

  const openEditProductModal = (prod) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name || prod.product_name || "",
      price: prod.price || prod.product_price || "",
      old_price: prod.old_price || prod.product_old_price || "",
      stock: prod.stock ?? "10",
      category_id: prod.category_id || categories[0]?.id || "",
      description: prod.description || "",
      image: null,
    });
    setIsProductModalOpen(true);
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await UpdateOrder(orderId, { status: newStatus });
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)),
      );
      showToast(`Order status updated to ${newStatus}`);
    } catch (error) {
      showToast(error?.message || "Failed to update order status", "error");
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const formData = new FormData();
      formData.append("name", productForm.name);
      formData.append("price", productForm.price);
      if (productForm.old_price)
        formData.append("old_price", productForm.old_price);
      formData.append("stock", productForm.stock || 0);
      formData.append("foreignid", productForm.category_id);
      formData.append("description", productForm.description);
      if (productForm.image) {
        formData.append("imageurl", productForm.image);
      }

      if (editingProduct) {
        const res = await productService.updateProduct(
          editingProduct.id,
          formData,
        );
        const updated = res.product || res;
        setProducts((prev) =>
          prev.map((p) =>
            p.id === editingProduct.id ? { ...p, ...updated } : p,
          ),
        );
        showToast("Product updated successfully");
      } else {
        const res = await productService.createProduct(formData);
        const created = res.product || res;
        setProducts((prev) => [created, ...prev]);
        showToast("Product added successfully");
      }
      setIsProductModalOpen(false);
    } catch (error) {
      showToast(error?.message || "Error saving product", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim() || !newSlugName.trim()) return;
    try {
      const res = await categoryService.createCategory({
        name: newCategoryName.trim(),
        slug: newSlugName.trim(),
      });
      const created = res.category || res;
      setCategories((prev) => [...prev, created]);
      setNewCategoryName("");
      setNewSlugName("");
      showToast("Category added successfully");
    } catch (error) {
      showToast(error?.message || "Error saving category", "error");
    }
  };

  const handleUpdateCategory = async (e) => {
    e.preventDefault();
    if (!editingCategory || !editCategoryName.trim()) return;
    try {
      setUpdatingCategory(true);
      const trimmedName = editCategoryName.trim();
      const res = await categoryService.updateCategory(editingCategory.id, {
        name: trimmedName,
      });
      const updated = res.category || {
        ...editingCategory,
        name: trimmedName,
      };
      setCategories((prev) =>
        prev.map((c) => (c.id === editingCategory.id ? updated : c)),
      );
      setEditingCategory(null);
      setEditCategoryName("");
      showToast("Category updated successfully");
    } catch (error) {
      showToast(error?.message || "Error updating category", "error");
    } finally {
      setUpdatingCategory(false);
    }
  };

  const handleDeleteCategory = async (id) => {
    if (
      !window.confirm(
        "Deleting this category may affect associated products. Are you sure?",
      )
    )
      return;
    try {
      await categoryService.deleteCategory(id);
      setCategories((prev) => prev.filter((c) => c.id !== id));
      showToast("Category deleted successfully");
    } catch (error) {
      showToast(error?.message || "Failed to delete category", "error");
    }
  };

  const handleDeleteUser = async (id) => {
    if (String(id) === String(user.id)) {
      showToast("You cannot delete your own account!", "error");
      return;
    }
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await userService.DeleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      showToast("User deleted successfully");
    } catch (error) {
      showToast(error?.message || "Failed to delete user", "error");
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    try {
      await DeleteOrder(orderId);
      setOrders((prev) => prev.filter((o) => o.id !== orderId));
      showToast("Order deleted successfully");
    } catch (error) {
      showToast(error?.message || "Failed to delete order", "error");
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;
    try {
      await productService.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      showToast("Product deleted successfully");
    } catch (error) {
      showToast(error?.message || "Failed to delete product", "error");
    }
  };

  const getStatusBadge = (status) => {
    const s = (status || "pending").toLowerCase();
    if (s === "delivered")
      return "bg-emerald-50 text-emerald-600 border-emerald-200";
    if (s === "shipped") return "bg-blue-50 text-blue-600 border-blue-200";
    if (s === "paid") return "bg-orange-50 text-[#ff8716] border-orange-200";
    return "bg-amber-50 text-amber-600 border-amber-200";
  };

  return (
    <div className="min-h-screen bg-orange-600/20 flex flex-col lg:flex-row font-sans m-2 rounded-md">
      {/* Success or Error messages */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-5 py-3 rounded-2xl shadow-lg text-white font-medium text-sm flex items-center gap-2 transition-all ${
            toast.type === "error" ? "bg-red-600" : "bg-emerald-600"
          }`}
        >
          <CheckCircle2 size={18} />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Admin Side Bar */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        orders={orders}
        products={products}
      />

      {/* Admin Header & users , orders , categories , products Data */}
      <main className="flex-1 p-5 lg:p-8 space-y-6 overflow-y-auto">
        <AdminHeader
          activeTab={activeTab}
          user={user}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
        {dataLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#ff8716]"></div>
          </div>
        ) : (
          <>
            <Overview
              getStatusBadge={getStatusBadge}
              getCustomerName={getCustomerName}
              stats={stats}
              activeTab={activeTab}
              products={products}
              orders={orders}
              setActiveTab={setActiveTab}
            />

            <OrdersTab
              handleDeleteOrder={handleDeleteOrder}
              handleStatusChange={handleStatusChange}
              getCustomerName={getCustomerName}
              activeTab={activeTab}
              filteredOrders={filteredOrders}
              orderFilter={orderFilter}
              setOrderFilter={setOrderFilter}
              getStatusBadge={getStatusBadge}
              openDropdownId={openDropdownId}
              setOpenDropdownId={setOpenDropdownId}
              isFilterOpen={isFilterOpen}
              setIsFilterOpen={setIsFilterOpen}
            />

            <ProductsTab
              activeTab={activeTab}
              filteredProducts={filteredProducts}
              openAddProductModal={openAddProductModal}
              openEditProductModal={openEditProductModal}
              handleDeleteProduct={handleDeleteProduct}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
            />

            <CategoriesTab
              activeTab={activeTab}
              handleAddCategory={handleAddCategory}
              newCategoryName={newCategoryName}
              setNewCategoryName={setNewCategoryName}
              setNewSlugName={setNewSlugName}
              newSlugName={newSlugName}
              onOpenEditCategory={openEditCategoryModal}
              handleDeleteCategory={handleDeleteCategory}
              filteredCategories={filteredCategories}
            />

            <CustomersTab
              activeTab={activeTab}
              users={users}
              handleDeleteUser={handleDeleteUser}
            />
          </>
        )}
      </main>

      {/* Product Modal to edit the products */}
      <ProductModal
        isProductModalOpen={isProductModalOpen}
        editingProduct={editingProduct}
        setIsProductModalOpen={setIsProductModalOpen}
        handleProductSubmit={handleProductSubmit}
        productForm={productForm}
        setProductForm={setProductForm}
        categories={categories}
        submitting={submitting}
      />

      {/* Category Modal to edit categories */}
      <CategoryModal
        editingCategory={editingCategory}
        editCategoryName={editCategoryName}
        setEditCategoryName={setEditCategoryName}
        setEditingCategory={setEditingCategory}
        handleUpdateCategory={handleUpdateCategory}
        updatingCategory={updatingCategory}
      />
    </div>
  );
}
