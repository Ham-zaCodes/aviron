"use client";

import React from "react";
import Link from "next/link";
import { FiMail, FiMapPin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black">
                A
              </div>
              <span className="text-xl font-black tracking-tighter text-slate-900">
                AVIRON
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Your one-stop destination for premium lifestyle products. Quality,
              comfort, and style delivered to your doorstep.
            </p>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-black text-slate-900 mb-6 uppercase tracking-wider text-xs">
              Shop
            </h3>
            <ul className="space-y-4 text-sm font-bold text-slate-500">
              <li>
                <Link href="/" className="hover:text-blue-600">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/?category=Electronics" className="hover:text-blue-600">
                  Electronics
                </Link>
              </li>
              <li>
                <Link href="/?category=Fashion" className="hover:text-blue-600">
                  Fashion
                </Link>
              </li>
              <li>
                <Link href="/?category=Home+%26+Living" className="hover:text-blue-600">
                  Home & Living
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-black text-slate-900 mb-6 uppercase tracking-wider text-xs">
              Account
            </h3>
            <ul className="space-y-4 text-sm font-bold text-slate-500">
              <li>
                <Link href="/dashboard" className="hover:text-blue-600">
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-blue-600">
                  View Cart
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-blue-600">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-blue-600">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-black text-slate-900 mb-6 uppercase tracking-wider text-xs">
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm font-bold text-slate-500">
              <li className="flex items-start gap-3">
                <FiMapPin className="text-blue-600 mt-1 flex-shrink-0" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sector+F-10+Islamabad+Pakistan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 transition-colors"
                >
                  Sector F-10, Islamabad,
                  <br />
                  Pakistan
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-blue-600 flex-shrink-0" />
                <a
                  href="mailto:support@aviron.com"
                  className="hover:text-blue-600 transition-colors"
                >
                  support@aviron.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-50"></div>
      </div>
    </footer>
  );
}
