"use client";

import React, { useState, useEffect, Suspense, useRef } from "react";
import { useCartStore } from "@/store/useCartStore";
import { useSearchParams } from "next/navigation";
import {
  FiSearch,
  FiSliders,
  FiShoppingBag,
  FiPlus,
  FiChevronDown,
  FiCheck,
} from "react-icons/fi";

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  stock: number;
}

type SortOption = {
  label: string;
  value: string;
};

const sortOptions: SortOption[] = [
  { label: "Default", value: "default" },
  { label: "Price: Low → High", value: "price_asc" },
  { label: "Price: High → Low", value: "price_desc" },
  { label: "Name: A → Z", value: "name_asc" },
  { label: "Name: Z → A", value: "name_desc" },
];

// Sort products client-side
function sortProducts(products: Product[], sortValue: string): Product[] {
  const sorted = [...products];
  switch (sortValue) {
    case "price_asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price_desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "name_asc":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "name_desc":
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    default:
      return sorted;
  }
}

export default function CustomerHome() {
  return (
    <Suspense>
      <HomeContent />
    </Suspense>
  );
}

function HomeContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortValue, setSortValue] = useState("default");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All",
  );

  const addToCart = useCartStore((state) => state.addToCart);

  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Home & Living",
    "Accessories",
  ];

  // Sync category from URL params
  useEffect(() => {
    const cat = searchParams.get("category") || "All";
    setSelectedCategory(cat);
  }, [searchParams]);

  // Close sort dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setIsSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        let url = "/api/products";
        const params = new URLSearchParams();
        if (selectedCategory !== "All")
          params.append("category", selectedCategory);
        if (search) params.append("search", search);
        if (params.toString()) url += `?${params.toString()}`;

        const res = await fetch(url);
        const data = await res.json();
        if (Array.isArray(data)) setProducts(data);
      } catch (error) {
        console.error("Error loading products:", error);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(fetchProducts, 300);
    return () => clearTimeout(debounce);
  }, [selectedCategory, search]);

  // Apply sort to products
  const displayedProducts = sortProducts(products, sortValue);

  const activeSortLabel =
    sortOptions.find((o) => o.value === sortValue)?.label ?? "Sort By";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Header */}
      <div className="mb-12 space-y-4">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900">
          Discover Your Next{" "}
          <span className="text-blue-600">Favorite Thing</span>
        </h1>
        <p className="text-slate-500 text-lg max-w-xl">
          Curated products for a modern lifestyle. High quality, quick shipping,
          seamless shopping experience.
        </p>
      </div>

      {/* Control Bar */}
      <div className="space-y-6 mb-12">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          {/* Search Input */}
          <div className="relative w-full sm:max-w-md">
            <FiSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
            />
          </div>

          {/* ✅ Sort By Dropdown */}
          <div className="relative w-full sm:w-auto" ref={sortRef}>
            <button
              onClick={() => setIsSortOpen((prev) => !prev)}
              className="w-full sm:w-auto px-5 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors shadow-sm"
            >
              <FiSliders />
              {activeSortLabel}
              <FiChevronDown
                className={`transition-transform duration-200 ${isSortOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Dropdown Menu */}
            {isSortOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-white border border-slate-100 rounded-2xl shadow-xl z-50 overflow-hidden">
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSortValue(option.value);
                      setIsSortOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium transition-colors
                      ${
                        sortValue === option.value
                          ? "bg-blue-50 text-blue-600"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                  >
                    {option.label}
                    {sortValue === option.value && (
                      <FiCheck className="text-blue-600" size={16} />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-all duration-200 ${
                selectedCategory === category
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/10"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="animate-pulse space-y-4">
              <div className="bg-slate-200 aspect-square rounded-2xl w-full" />
              <div className="h-4 bg-slate-200 rounded w-2/3" />
              <div className="h-4 bg-slate-200 rounded w-1/4" />
            </div>
          ))}
        </div>
      ) : displayedProducts.length === 0 ? (
        <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
          <FiShoppingBag className="mx-auto text-slate-300 mb-4" size={48} />
          <h3 className="text-lg font-bold text-slate-800">
            No products found
          </h3>
          <p className="text-slate-400 mt-1">
            Try adjusting your filters or search criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedProducts.map((product) => (
            <div
              key={product._id}
              className="group bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="aspect-square w-full relative bg-slate-50 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="font-bold text-slate-800 text-lg group-hover:text-blue-600 transition-colors line-clamp-1 mt-1">
                    {product.name}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xl font-black text-slate-900">
                    ${product.price}
                  </span>
                  <button
                    onClick={() =>
                      addToCart({
                        _id: product._id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        quantity: 1,
                      })
                    }
                    className="p-3 bg-slate-900 text-white rounded-xl hover:bg-blue-600 transition-colors shadow-md shadow-slate-900/10 flex items-center justify-center group-hover:rotate-90 duration-300"
                  >
                    <FiPlus size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
