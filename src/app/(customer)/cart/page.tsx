"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  FiTrash2,
  FiMinus,
  FiPlus,
  FiArrowLeft,
  FiShoppingBag,
} from "react-icons/fi";
import { useCartStore } from "@/store/useCartStore";

export default function ShoppingCart() {
  const { cart, addToCart, removeFromCart, clearCart, getTotal } =
    useCartStore();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch by waiting until client-side mounting is complete
  useEffect(() => {
    setMounted(true);
  }, []);

  const subtotal = getTotal();
  const shipping = subtotal > 0 ? 15.0 : 0.0;
  const total = subtotal + shipping;

  // Render a clean structural placeholder during server rendering to prevent UI flickering
  if (!mounted) {
    return <div className="min-h-[70vh] bg-slate-50" />;
  }

  // Handle single item decrement
  const handleDecrement = (item: any) => {
    if (item.quantity > 1) {
      // Custom direct manipulation if store requires it, or handle via updated store definition
      // For this implementation, we decrement quantity safely by mimicking subtraction
      useCartStore.setState({
        cart: cart.map((i) =>
          i._id === item._id ? { ...i, quantity: i.quantity - 1 } : i,
        ),
      });
    } else {
      removeFromCart(item._id);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-slate-100 p-6 rounded-full mb-4">
          <FiShoppingBag size={48} className="text-slate-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">
          Your cart is empty
        </h2>
        <p className="text-slate-500 mb-8">
          Looks like you haven't added anything yet.
        </p>
        <Link
          href="/"
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/10"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Shopping Cart</h1>
          <p className="text-slate-500 text-sm mt-1">
            Review your selections before heading to checkout.
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-sm font-bold text-red-500 hover:underline"
        >
          Clear All Items
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Cart Items List */}
        <div className="lg:col-span-8 space-y-6">
          {cart.map((item) => (
            <div
              key={item._id}
              className="flex flex-col sm:flex-row items-center gap-6 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm transition-all hover:border-slate-200"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 rounded-2xl object-cover bg-slate-50"
              />

              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-bold text-slate-800 text-lg line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-blue-600 font-black mt-0.5">${item.price}</p>
              </div>

              {/* Quantity Selector Panel */}
              <div className="flex items-center gap-4 bg-slate-50 rounded-xl p-1.5 border border-slate-100">
                <button
                  onClick={() => handleDecrement(item)}
                  className="p-1.5 hover:text-blue-600 hover:bg-white rounded-lg transition-all"
                >
                  <FiMinus size={14} />
                </button>
                <span className="font-black w-6 text-center text-slate-800 select-none">
                  {item.quantity}
                </span>
                <button
                  onClick={() => addToCart(item)}
                  className="p-1.5 hover:text-blue-600 hover:bg-white rounded-lg transition-all"
                >
                  <FiPlus size={14} />
                </button>
              </div>

              {/* Aggregated Item Total */}
              <div className="text-right hidden sm:block min-w-[100px]">
                <p className="font-black text-slate-900 text-lg">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>

              {/* Immediate Structural Purge */}
              <button
                onClick={() => removeFromCart(item._id)}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
              >
                <FiTrash2 size={20} />
              </button>
            </div>
          ))}

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline mt-4"
          >
            <FiArrowLeft /> Continue Shopping
          </Link>
        </div>

        {/* Financial Aggregation Card */}
        <div className="lg:col-span-4">
          <div className="bg-slate-900 text-white rounded-3xl p-8 sticky top-28 shadow-xl shadow-slate-900/10">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-4 border-b border-slate-800 pb-6 mb-6">
              <div className="flex justify-between text-slate-400 font-medium">
                <span>Subtotal</span>
                <span className="text-white font-bold">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-slate-400 font-medium">
                <span>Shipping</span>
                <span className="text-white font-bold">
                  ${shipping.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex justify-between text-xl font-black mb-8">
              <span>Total</span>
              <span className="text-blue-400">${total.toFixed(2)}</span>
            </div>

            <Link
              href="/checkout"
              className="block w-full bg-blue-600 text-white text-center py-4 rounded-xl font-black text-lg hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98]"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
