import React from "react";
import Link from "next/link";
import { FiArrowLeft, FiShield } from "react-icons/fi";

const sections = [
  {
    title: "Information We Collect",
    content: `When you create an account or place an order, we collect personal information such as your name, email address, shipping address, and payment details. We also automatically collect browsing data including IP address, browser type, pages visited, and time spent on our site to improve your experience.`,
  },
  {
    title: "How We Use Your Information",
    content: `We use your information to process and fulfill your orders, send order confirmations and shipping updates, provide customer support, improve our products and services, and send promotional emails if you have opted in. We do not sell your personal data to third parties.`,
  },
  {
    title: "Data Sharing",
    content: `We share your information only with trusted service providers necessary to operate our business — such as payment processors and shipping carriers — who are contractually obligated to keep your data secure. We may also disclose information when required by law or to protect our rights.`,
  },
  {
    title: "Cookies",
    content: `We use cookies and similar tracking technologies to maintain your session, remember your cart, and analyze site traffic. You can control cookie settings through your browser. Disabling cookies may affect certain features of the site such as the shopping cart.`,
  },
  {
    title: "Data Security",
    content: `We implement industry-standard security measures including SSL encryption, secure database storage, and access controls to protect your personal information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.`,
  },
  {
    title: "Your Rights",
    content: `You have the right to access, correct, or delete your personal data at any time. You may also opt out of marketing communications by clicking the unsubscribe link in any email. To exercise these rights, contact us at support@aviron.com.`,
  },
  {
    title: "Data Retention",
    content: `We retain your personal information for as long as your account is active or as needed to provide services. Order records are kept for up to 7 years for legal and accounting purposes. You may request deletion of your account and associated data at any time.`,
  },
  {
    title: "Changes to This Policy",
    content: `We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on this page with an updated date. Continued use of our services after changes constitutes acceptance of the updated policy.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors mb-8"
      >
        <FiArrowLeft /> Back to Shop
      </Link>

      {/* Header */}
      <div className="flex items-center gap-4 mb-10">
        <div className="p-3 bg-blue-50 rounded-2xl">
          <FiShield className="text-blue-600" size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-900">Privacy Policy</h1>
          <p className="text-slate-400 text-sm mt-1">Last updated: January 2025</p>
        </div>
      </div>

      <p className="text-slate-600 leading-relaxed mb-10 p-5 bg-blue-50 border border-blue-100 rounded-2xl text-sm">
        At <span className="font-bold text-slate-800">AVIRON</span>, we are committed to protecting your privacy. This policy explains what data we collect, how we use it, and your rights regarding your personal information.
      </p>

      {/* Sections */}
      <div className="space-y-8">
        {sections.map((section, i) => (
          <div key={i} className="border-b border-slate-100 pb-8 last:border-0">
            <h2 className="text-lg font-black text-slate-900 mb-3">
              {i + 1}. {section.title}
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm">{section.content}</p>
          </div>
        ))}
      </div>

      {/* Contact */}
      <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-slate-100">
        <h3 className="font-black text-slate-900 mb-2">Contact Us</h3>
        <p className="text-sm text-slate-500">
          If you have any questions about this Privacy Policy, please contact us at{" "}
          <a href="mailto:support@aviron.com" className="text-blue-600 font-bold hover:underline">
            support@aviron.com
          </a>
          {" "}or visit our store at Sector F-10, Islamabad, Pakistan.
        </p>
      </div>
    </div>
  );
}
