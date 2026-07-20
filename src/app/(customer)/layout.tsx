"use client";

import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Dynamic Global Navbar with Zustand Cart Counter */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow">{children}</main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
