"use client";

import React, { useState } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiImage, FiSearch } from "react-icons/fi";

// Mock data - eventually fetched from your MongoDB via useEffect/React Query
const initialProducts = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 299,
    stock: 15,
    image: "/placeholder.jpg",
  },
  {
    id: "2",
    name: "Ergonomic Office Chair",
    category: "Furniture",
    price: 450,
    stock: 8,
    image: "/placeholder.jpg",
  },
  {
    id: "3",
    name: "Mechanical Gaming Keyboard",
    category: "Accessories",
    price: 120,
    stock: 42,
    image: "/placeholder.jpg",
  },
];

export default function AdminProducts() {
  const [products] = useState(initialProducts);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Product Management
          </h1>
          <p className="text-gray-500">
            Add, edit, or remove items from your store inventory.
          </p>
        </div>
        <button className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
          <FiPlus size={18} />
          Add New Product
        </button>
      </div>

      {/* Filters and Search */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full rounded-lg border border-gray-200 py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm focus:outline-none">
          <option>All Categories</option>
          <option>Electronics</option>
          <option>Furniture</option>
          <option>Accessories</option>
        </select>
      </div>

      {/* Product Table - Responsive Wrapper */}
      <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b bg-gray-50 text-sm font-semibold text-gray-600">
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((product) => (
              <tr
                key={product.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-gray-400">
                      <FiImage size={20} />
                    </div>
                    <span className="font-medium text-gray-900">
                      {product.name}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {product.category}
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                  ${product.price}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                      product.stock < 10
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {product.stock} in stock
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="rounded p-2 text-gray-400 hover:bg-blue-50 hover:text-blue-600">
                      <FiEdit2 size={18} />
                    </button>
                    <button className="rounded p-2 text-gray-400 hover:bg-red-50 hover:text-red-600">
                      <FiTrash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
