"use client";

import React, { useState, useEffect } from "react";
import { FiShoppingBag, FiDollarSign, FiTrendingUp } from "react-icons/fi";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, ordersRes] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/orders"),
        ]);
        const products = await productsRes.json();
        const orders = await ordersRes.json();

        const totalRevenue = Array.isArray(orders)
          ? orders.reduce((sum: number, o: any) => sum + (o.totalAmount || 0), 0)
          : 0;

        setStats({
          totalOrders: Array.isArray(orders) ? orders.length : 0,
          totalRevenue,
          totalProducts: Array.isArray(products) ? products.length : 0,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { title: "Total Orders", value: stats.totalOrders, icon: FiShoppingBag, color: "bg-blue-500", textColor: "text-blue-600" },
    { title: "Revenue", value: `$${stats.totalRevenue.toFixed(2)}`, icon: FiDollarSign, color: "bg-green-500", textColor: "text-green-600" },
    { title: "Products", value: stats.totalProducts, icon: FiTrendingUp, color: "bg-purple-500", textColor: "text-purple-600" },
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Here's an overview of your store.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">
                  {loading ? "—" : stat.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10`}>
                <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}