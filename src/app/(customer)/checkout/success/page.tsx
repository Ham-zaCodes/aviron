"use client";

import React, { useEffect } from "react";
import { useCartStore } from "@/store/useCartStore";
import { FiCheckCircle, FiArrowRight, FiPackage } from "react-icons/fi";
import Link from "next/link";

export default function SuccessPage() {
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    // Clear the cart as soon as the user reaches the success page
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-8 bg-white p-10 rounded-3xl border border-slate-100 shadow-xl">
        <div className="flex justify-center">
          <div className="bg-green-100 p-4 rounded-full text-green-600 animate-bounce">
            <FiCheckCircle size={64} />
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-black text-slate-900 mb-2">
            Order Confirmed!
          </h1>
          <p className="text-slate-500">
            Thank you for your purchase. We’ve received your order and are
            getting it ready for shipment.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/dashboard"
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all"
          >
            <FiPackage /> Track My Order
          </Link>

          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 text-slate-600 font-bold hover:text-slate-900 transition-colors"
          >
            Continue Shopping <FiArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
}
