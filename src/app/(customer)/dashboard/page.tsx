"use client";

import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import {
  FiPackage,
  FiTruck,
  FiCheckCircle,
  FiClock,
  FiChevronDown,
  FiChevronUp,
  FiMapPin,
} from "react-icons/fi";

interface OrderItem {
  product: { name: string; image: string; category: string } | string;
  quantity: number;
  price: number;
}

interface Order {
  _id: string;
  totalAmount: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
  shippingAddress: { street: string; city: string; zipCode: string };
}

const statusStep: Record<string, number> = {
  Pending: 1,
  Processing: 1,
  Shipped: 2,
  Delivered: 3,
  Cancelled: 0,
};

export default function UserDashboard() {
  const { data: session } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!session?.user?.id) return;
    fetch(`/api/orders?userId=${session.user.id}`)
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data)) setOrders(data); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [session]);

  const toggle = (id: string) => setExpanded((prev) => (prev === id ? null : id));

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-slate-900">My Orders</h1>
        <p className="text-slate-500">Track your shipments and view order history.</p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-3xl border border-slate-100 p-6 animate-pulse">
              <div className="h-4 bg-slate-200 rounded w-1/3 mb-3" />
              <div className="h-4 bg-slate-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <FiPackage size={48} className="mx-auto mb-4" />
          <p className="font-bold text-lg">No orders yet</p>
          <p className="text-sm">Your orders will appear here after checkout.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const step = statusStep[order.status] ?? 1;
            const isOpen = expanded === order._id;

            return (
              <div
                key={order._id}
                className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden"
              >
                {/* Order Header */}
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex flex-wrap justify-between items-center gap-4">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Order ID</span>
                    <p className="font-bold text-slate-900 text-sm">#{order._id.slice(-8).toUpperCase()}</p>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Date</span>
                    <p className="font-bold text-slate-900 text-sm">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total</span>
                    <p className="font-bold text-blue-600">${order.totalAmount.toFixed(2)}</p>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Status</span>
                    <p className={`text-sm font-bold ${order.status === "Delivered" ? "text-green-600" : order.status === "Cancelled" ? "text-red-500" : "text-blue-600"}`}>
                      {order.status}
                    </p>
                  </div>
                  <button
                    onClick={() => toggle(order._id)}
                    className="flex items-center gap-1 text-sm font-bold text-slate-900 bg-white px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
                  >
                    {isOpen ? "Hide Details" : "View Details"}
                    {isOpen ? <FiChevronUp /> : <FiChevronDown />}
                  </button>
                </div>

                {/* Progress Tracker */}
                {order.status !== "Cancelled" && (
                  <div className="px-6 pt-6">
                    <div className="relative flex justify-between items-center max-w-2xl mx-auto py-4">
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-100 -z-10" />
                      {[
                        { label: "Confirmed", icon: FiClock, s: 1 },
                        { label: "Shipped", icon: FiTruck, s: 2 },
                        { label: "Delivered", icon: FiCheckCircle, s: 3 },
                      ].map(({ label, icon: Icon, s }) => (
                        <div key={label} className="flex flex-col items-center gap-2">
                          <div className={`p-2 rounded-full ${step >= s ? s === 3 ? "bg-green-500 text-white" : "bg-blue-600 text-white" : "bg-slate-100 text-slate-400"}`}>
                            <Icon size={20} />
                          </div>
                          <span className="text-[10px] font-bold uppercase">{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Expandable Details */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 mt-4 space-y-4">
                    {/* Items */}
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Items Ordered</p>
                      <div className="space-y-3">
                        {order.items.map((item, i) => {
                          const name = typeof item.product === "object" ? item.product.name : "Product";
                          const image = typeof item.product === "object" ? item.product.image : null;
                          return (
                            <div key={i} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl">
                              {image && (
                                <img src={image} alt={name} className="w-12 h-12 rounded-lg object-cover bg-slate-200 flex-shrink-0" />
                              )}
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-slate-800 truncate">{name}</p>
                                <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                              </div>
                              <p className="text-sm font-black text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Shipping Address */}
                    {order.shippingAddress?.street && (
                      <div className="p-4 bg-slate-50 rounded-xl flex items-start gap-3">
                        <FiMapPin className="text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Shipping Address</p>
                          <p className="text-sm font-medium text-slate-700">
                            {order.shippingAddress.street}, {order.shippingAddress.city} {order.shippingAddress.zipCode}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
