"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiShoppingCart,
  FiMenu,
  FiX,
  FiUser,
  FiSearch,
  FiChevronDown,
  FiArrowRight,
  FiLogOut,
  FiPackage,
  FiSettings,
} from "react-icons/fi";
import { useCartStore } from "@/store/useCartStore";
import { useSession, signOut } from "next-auth/react";

const CATEGORIES = [
  "All",
  "Electronics",
  "Fashion",
  "Home & Living",
  "Accessories",
];

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Search state
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const cart = useCartStore((state) => state.cart);
  const catRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close category dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (catRef.current && !catRef.current.contains(e.target as Node)) {
        setCatOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close user dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setUserOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Auto-focus search input when overlay opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  // Close search overlay on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setSearchQuery("");
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const goToCategory = (cat: string) => {
    setCatOpen(false);
    router.push(cat === "All" ? "/" : `/?category=${encodeURIComponent(cat)}`);
  };

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    router.push(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery("");
  };

  const handleLogout = () => {
    setUserOpen(false);
    setIsOpen(false);
    signOut({ callbackUrl: "/login" });
  };

  // Get initials for avatar
  const getInitials = (name?: string | null) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => {
              setSearchOpen(false);
              setSearchQuery("");
            }}
          />
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden">
            <form
              onSubmit={handleSearch}
              className="flex items-center gap-3 px-5 py-4"
            >
              <FiSearch className="text-slate-400 shrink-0" size={22} />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="flex-1 text-lg text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <FiX size={18} />
                </button>
              )}
              <button
                type="submit"
                disabled={!searchQuery.trim()}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Search <FiArrowRight size={16} />
              </button>
            </form>
            <div className="border-t border-slate-100 px-5 py-3 flex flex-wrap gap-2">
              <span className="text-xs text-slate-400 font-semibold self-center">
                Browse:
              </span>
              {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                    goToCategory(cat);
                  }}
                  className="px-3 py-1 text-xs font-bold bg-slate-100 text-slate-600 rounded-full hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl">
                A
              </div>
              <span className="text-2xl font-black tracking-tighter text-slate-900 hidden sm:block">
                AVIRON
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
              <Link href="/" className="hover:text-blue-600 transition-colors">
                Shop
              </Link>

              {/* Categories Dropdown */}
              <div ref={catRef} className="relative">
                <button
                  onClick={() => setCatOpen((p) => !p)}
                  className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                >
                  Categories{" "}
                  <FiChevronDown
                    size={14}
                    className={`transition-transform ${catOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {catOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-slate-100 rounded-2xl shadow-xl py-2 z-50">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => goToCategory(cat)}
                        className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/dashboard"
                className="hover:text-blue-600 transition-colors"
              >
                My Orders
              </Link>

              {session?.user?.role === "admin" && (
                <Link
                  href="/admin/dashboard"
                  className="text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors"
                >
                  Admin Panel
                </Link>
              )}
            </div>

            {/* Icons Section */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Search Icon */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
                title="Search"
              >
                <FiSearch size={20} />
              </button>

              {/* ✅ User Icon — dropdown if logged in, link to login if not */}
              {mounted && session ? (
                <div ref={userRef} className="relative">
                  <button
                    onClick={() => setUserOpen((p) => !p)}
                    className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-50 transition-colors"
                    title="Account"
                  >
                    {/* Avatar Circle with Initials */}
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center">
                      {getInitials(session.user?.name)}
                    </div>
                    <FiChevronDown
                      size={14}
                      className={`text-slate-500 transition-transform hidden sm:block ${userOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {/* User Dropdown */}
                  {userOpen && (
                    <div className="absolute right-0 top-full mt-3 w-56 bg-white border border-slate-100 rounded-2xl shadow-xl z-50 overflow-hidden">
                      {/* User Info Header */}
                      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                        <p className="text-sm font-black text-slate-900 truncate">
                          {session.user?.name}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {session.user?.email}
                        </p>
                        <span
                          className={`mt-1 inline-block text-[10px] font-black px-2 py-0.5 rounded-full ${
                            session.user?.role === "admin"
                              ? "bg-blue-100 text-blue-600"
                              : "bg-green-100 text-green-600"
                          }`}
                        >
                          {session.user?.role === "admin"
                            ? "Admin"
                            : "Customer"}
                        </span>
                      </div>

                      {/* Dropdown Links */}
                      <div className="py-2">
                        <Link
                          href="/dashboard"
                          onClick={() => setUserOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                        >
                          <FiPackage size={16} className="text-slate-400" />
                          My Orders
                        </Link>

                        {session.user?.role === "admin" && (
                          <Link
                            href="/admin/dashboard"
                            onClick={() => setUserOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                          >
                            <FiSettings size={16} className="text-slate-400" />
                            Admin Panel
                          </Link>
                        )}

                        <hr className="my-1 border-slate-100" />

                        {/* ✅ Logout Button */}
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <FiLogOut size={16} />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                // Not logged in — show login link
                <Link
                  href="/login"
                  className="p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
                  title="Login"
                >
                  <FiUser size={20} />
                </Link>
              )}

              {/* Cart Icon */}
              <Link
                href="/cart"
                className="relative p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
              >
                <FiShoppingCart size={20} />
                {mounted && cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
              >
                {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Sidebar */}
        <div
          className={`md:hidden fixed inset-0 z-40 transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-3/4 max-w-sm bg-white p-6 shadow-2xl flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <span className="font-black text-xl">Menu</span>
              <button onClick={() => setIsOpen(false)}>
                <FiX size={24} />
              </button>
            </div>

            {/* ✅ Mobile User Info */}
            {mounted && session && (
              <div className="mb-6 p-4 bg-slate-50 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">
                  {getInitials(session.user?.name)}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-slate-900 text-sm truncate">
                    {session.user?.name}
                  </p>
                  <p className="text-xs text-slate-400 truncate">
                    {session.user?.email}
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-5 text-lg font-bold text-slate-800 flex-1">
              <Link href="/" onClick={() => setIsOpen(false)}>
                Shop All
              </Link>
              <div>
                <p className="text-slate-400 text-xs uppercase tracking-widest mb-3">
                  Categories
                </p>
                <div className="flex flex-col gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setIsOpen(false);
                        goToCategory(cat);
                      }}
                      className="text-left text-base font-semibold text-slate-700 hover:text-blue-600 transition-colors"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                My Orders
              </Link>

              {session?.user?.role === "admin" && (
                <Link
                  href="/admin/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="text-blue-600"
                >
                  Admin Panel
                </Link>
              )}
            </div>

            <hr className="border-slate-100 my-4" />

            {/* ✅ Mobile Logout / Login */}
            {mounted && session ? (
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 py-3 px-4 bg-red-50 text-red-500 font-bold rounded-xl hover:bg-red-100 transition-colors"
              >
                <FiLogOut size={18} />
                Sign Out
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
              >
                <FiUser size={18} />
                Sign In
              </Link>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
