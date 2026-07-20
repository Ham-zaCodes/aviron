"use client";

import React, { useState, useEffect } from "react";
import {
  FiPlus,
  FiPackage,
  FiDollarSign,
  FiTag,
  FiFileText,
  FiImage,
  FiCheck,
  FiTrash2,
} from "react-icons/fi";

interface Product {
  _id?: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  stock: number;
}

export default function AdminProductsPage() {
  // Form State
  const [formData, setFormData] = useState<Product>({
    name: "",
    price: 0,
    description: "",
    category: "Electronics",
    image: "",
    stock: 10,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [deleting, setDeleting] = useState<string | null>(null);

  const categories = ["Electronics", "Fashion", "Home & Living", "Accessories"];

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      if (Array.isArray(data)) setProducts(data);
    } catch (err) {
      console.error("Failed to load products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "price" || name === "stock" ? Number(value) : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSuccess(true);
        // Clear input form fields back to safe structural defaults
        setFormData({
          name: "",
          price: 0,
          description: "",
          category: "Electronics",
          image: "",
          stock: 10,
        });
        // Refresh local listing track below
        fetchProducts();

        // Hide success banner after 3 seconds
        setTimeout(() => setSuccess(false), 3000);
      } else {
        const errData = await res.json();
        alert(`Error: ${errData.error || "Failed to create product"}`);
      }
    } catch (error) {
      console.error("Submission failed:", error);
      alert("Network connectivity issue. Failed to connect to server backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8 bg-slate-50 min-h-screen">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
          <FiPackage className="text-blue-600" /> Inventory Manager
        </h1>
        <p className="text-slate-500 mt-1">
          Create, track, and publish mock merchandise directly into MongoDB.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Creation Form Panel */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <FiPlus className="text-blue-600" /> Add New Product
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title Name Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                Title / Name
              </label>
              <input
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Ergonomic Leather Chair"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium text-slate-800"
              />
            </div>

            {/* Financial & Stock Multi-Grid Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <FiDollarSign size={14} /> Price ($)
                </label>
                <input
                  required
                  type="number"
                  name="price"
                  min="1"
                  value={formData.price || ""}
                  onChange={handleChange}
                  placeholder="299"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-slate-800"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  Initial Stock
                </label>
                <input
                  required
                  type="number"
                  name="stock"
                  min="0"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="15"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium text-slate-800"
                />
              </div>
            </div>

            {/* Categorization Dropdown Select */}
            <div className="grid grid-cols-1 sm:grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <FiTag size={14} /> Structural Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Image Hosting URL Pointer */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <FiImage size={14} /> Product Image Link URL
              </label>
              <input
                required
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/photo-..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-xs text-slate-600 font-mono"
              />
            </div>

            {/* Description Textarea Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <FiFileText size={14} /> Description
              </label>
              <textarea
                required
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                placeholder="Provide a compelling description of structural parameters, accessories, sizing context..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all text-slate-600 text-sm font-medium"
              />
            </div>

            {/* Execution CTA Module */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-black text-lg text-white transition-all shadow-md flex items-center justify-center gap-2 ${
                loading
                  ? "bg-slate-400 cursor-not-allowed"
                  : "bg-slate-900 hover:bg-slate-800"
              }`}
            >
              {loading
                ? "Processing Database Write..."
                : "Publish to Live Catalog"}
            </button>

            {/* Micro Interaction Notification Success Banner */}
            {success && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-2 text-green-700 font-bold text-sm animate-fade-in-down">
                <FiCheck
                  className="bg-green-600 text-white rounded-full p-0.5"
                  size={18}
                />
                Product registered and injected safely into MongoDB collections!
              </div>
            )}
          </form>
        </div>

        {/* Right Side: Product List */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 uppercase tracking-wider text-xs">
              All Products ({products.length})
            </h3>

            {products.length === 0 ? (
              <p className="text-slate-400 text-xs italic">
                No products yet. Use the form to add one.
              </p>
            ) : (
              <div className="space-y-3">
                {products.map((p) => (
                  <div
                    key={p._id}
                    className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-10 h-10 rounded-lg object-cover bg-slate-200 flex-shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-black text-slate-800 truncate">
                        {p.name}
                      </p>
                      <p className="text-[10px] font-bold text-blue-600 mt-0.5">
                        {p.category} • ${p.price}
                      </p>
                    </div>
                    <span className="text-[10px] font-black px-2 py-1 bg-slate-200 text-slate-600 rounded-md">
                      Qty: {p.stock}
                    </span>
                    <button
                      disabled={deleting === p._id}
                      onClick={async () => {
                        if (!confirm(`Delete "${p.name}"?`)) return;
                        setDeleting(p._id!);
                        try {
                          const res = await fetch(`/api/products/${p._id}`, { method: "DELETE" });
                          if (res.ok) {
                            setProducts((prev) => prev.filter((x) => x._id !== p._id));
                          } else {
                            alert("Failed to delete product.");
                          }
                        } catch {
                          alert("Network error.");
                        } finally {
                          setDeleting(null);
                        }
                      }}
                      className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-40"
                      title="Delete product"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
