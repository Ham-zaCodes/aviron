"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  FiEye,
  FiTruck,
  FiCheckCircle,
  FiSearch,
  FiFilter,
  FiRefreshCw,
  FiX,
} from "react-icons/fi";

// --- Types ---
interface OrderItem {
  product: { _id: string; name: string; image: string } | null;
  quantity: number;
  price: number;
}

interface Order {
  _id: string;
  user: { _id: string; name?: string; email?: string } | null;
  items: OrderItem[];
  totalAmount: number;
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  paymentStatus: "Paid" | "Unpaid";
  shippingAddress: { street: string; city: string; zipCode: string };
  createdAt: string;
}

// --- Status Styles ---
const getStatusStyle = (status: string) => {
  switch (status) {
    case "Delivered":
      return "bg-green-100 text-green-700";
    case "Shipped":
      return "bg-blue-100 text-blue-700";
    case "Processing":
      return "bg-yellow-100 text-yellow-700";
    case "Cancelled":
      return "bg-red-100 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const getPaymentStyle = (status: string) => {
  return status === "Paid"
    ? "bg-green-100 text-green-700"
    : "bg-red-100 text-red-700";
};

const getUserDisplayName = (user: Order["user"]): string => {
  if (!user) return "Unknown";
  if (typeof user === "object") return user.name || user.email || "Unknown";
  return user;
};

const getUserEmail = (user: Order["user"]): string => {
  if (!user) return "N/A";
  if (typeof user === "object") return user.email ?? "N/A";
  return user;
};

// --- Order Detail Modal ---
function OrderDetailModal({
  order,
  onClose,
}: {
  order: Order;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Order Details</h2>
            <p className="text-xs text-gray-400 font-mono">{order._id}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-gray-100 text-gray-500"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Customer Info */}
          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-xs font-bold text-gray-400 uppercase mb-2">
              Customer
            </p>
            <p className="font-semibold text-gray-800">
              {getUserDisplayName(order.user)}
            </p>
            <p className="text-sm text-gray-500">{getUserEmail(order.user)}</p>
          </div>

          {/* Shipping Address */}
          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-xs font-bold text-gray-400 uppercase mb-2">
              Shipping Address
            </p>
            <p className="text-sm text-gray-700">
              {order.shippingAddress?.street}
            </p>
            <p className="text-sm text-gray-700">
              {order.shippingAddress?.city}, {order.shippingAddress?.zipCode}
            </p>
          </div>

          {/* Items */}
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase mb-2">
              Items Ordered
            </p>
            <div className="space-y-2">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-xl border border-gray-100 p-3"
                >
                  <div className="flex items-center gap-3">
                    {item.product?.image && (
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-10 h-10 rounded-lg object-cover bg-gray-100"
                      />
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-800">
                        {item.product?.name ?? "Product Deleted"}
                      </p>
                      <p className="text-xs text-gray-400">
                        Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between border-t pt-4">
            <p className="font-bold text-gray-700">Total Amount</p>
            <p className="text-xl font-black text-gray-900">
              ${order.totalAmount.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Main Page ---
export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filtered, setFiltered] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // --- Fetch Orders ---
  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/orders");
      if (!res.ok) throw new Error("Failed to fetch orders");
      const data: Order[] = await res.json();
      setOrders(data);
      setFiltered(data);
    } catch (err) {
      setError("Could not load orders. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // --- Search & Filter ---
  useEffect(() => {
    let result = orders;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((o) => {
        const name = o.user?.name?.toLowerCase() ?? "";
        const email = o.user?.email?.toLowerCase() ?? "";
        return (
          o._id.toLowerCase().includes(q) ||
          name.includes(q) ||
          email.includes(q)
        );
      });
    }

    if (statusFilter !== "All") {
      result = result.filter((o) => o.status === statusFilter);
    }

    setFiltered(result);
  }, [search, statusFilter, orders]);

  // --- Update Order Status ---
  const updateStatus = async (orderId: string, newStatus: Order["status"]) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) throw new Error("Update failed");

      // Update local state immediately (optimistic update)
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o)),
      );
    } catch {
      alert("Failed to update order status. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  };

  const statuses = [
    "All",
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  return (
    <>
      {/* Detail Modal */}
      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}

      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Order Management
            </h1>
            <p className="text-gray-500">
              Track customer purchases and update delivery statuses.
            </p>
          </div>
          <button
            onClick={fetchOrders}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </header>

        {/* Search and Status Filter */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by Order ID or Customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <FiFilter className="text-gray-400" />
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`rounded-full px-3 py-1 text-xs font-bold border transition-all ${
                  statusFilter === s
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="mb-6 rounded-xl bg-red-50 p-4 text-center text-red-600 text-sm">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
          </div>
        ) : filtered.length === 0 ? (
          // Empty State
          <div className="flex flex-col items-center justify-center py-24 text-gray-400">
            <FiSearch size={40} className="mb-4 opacity-30" />
            <p className="font-semibold">No orders found</p>
            <p className="text-sm">Try adjusting your search or filter</p>
          </div>
        ) : (
          // Orders Table
          <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b">
                <tr className="text-sm font-semibold text-gray-600">
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Payment</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((order) => (
                  <tr
                    key={order._id}
                    className="text-sm hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-mono text-xs text-blue-600 font-medium">
                      {order._id.slice(-8).toUpperCase()}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">
                        {getUserDisplayName(order.user)}
                      </p>
                      <p className="text-xs text-gray-400">
                        {getUserEmail(order.user)}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td className="px-6 py-4 font-semibold">
                      ${order.totalAmount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${getPaymentStyle(order.paymentStatus)}`}
                      >
                        {order.paymentStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusStyle(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-3">
                        {/* View Details */}
                        <button
                          title="View Details"
                          onClick={() => setSelectedOrder(order)}
                          className="text-gray-400 hover:text-blue-600 transition-colors"
                        >
                          <FiEye size={18} />
                        </button>
                        {/* Mark as Shipped */}
                        <button
                          title="Mark as Shipped"
                          disabled={
                            updatingId === order._id ||
                            order.status === "Shipped" ||
                            order.status === "Delivered" ||
                            order.status === "Cancelled"
                          }
                          onClick={() => updateStatus(order._id, "Shipped")}
                          className="text-gray-400 hover:text-orange-500 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          <FiTruck size={18} />
                        </button>
                        {/* Mark as Delivered */}
                        <button
                          title="Mark as Delivered"
                          disabled={
                            updatingId === order._id ||
                            order.status === "Delivered" ||
                            order.status === "Cancelled"
                          }
                          onClick={() => updateStatus(order._id, "Delivered")}
                          className="text-gray-400 hover:text-green-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          <FiCheckCircle size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer Count */}
        {!loading && filtered.length > 0 && (
          <p className="mt-4 text-center text-xs text-gray-400">
            Showing {filtered.length} of {orders.length} orders
          </p>
        )}
      </div>
    </>
  );
}
