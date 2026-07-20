"use client";

import React, { useState } from "react";
import { useCartStore } from "@/store/useCartStore";
import {
  FiLock,
  FiTruck,
  FiArrowLeft,
  FiCreditCard,
  FiCheckCircle,
  FiSmartphone,
} from "react-icons/fi";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// ─── Types ───────────────────────────────────────────────────────────────────
type PaymentMethod = "card" | "easypaisa" | "jazzcash";

interface CardDetails {
  number: string;
  name: string;
  expiry: string;
  cvv: string;
}

interface WalletDetails {
  phone: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
}

function formatPhone(value: string) {
  return value.replace(/\D/g, "").slice(0, 11);
}

// ─── Sub-components ──────────────────────────────────────────────────────────

// Payment Method Selector Tab
function PaymentTab({
  id,
  active,
  onClick,
  icon,
  label,
  color,
}: {
  id: PaymentMethod;
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  color: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 flex flex-col items-center gap-2 py-4 px-2 rounded-2xl border-2 transition-all font-bold text-sm ${
        active
          ? `${color} border-current shadow-md`
          : "border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

// Card Payment Form
function CardForm({
  details,
  onChange,
}: {
  details: CardDetails;
  onChange: (d: CardDetails) => void;
}) {
  return (
    <div className="space-y-4 mt-4">
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">
          Card Number
        </label>
        <div className="relative">
          <input
            type="text"
            placeholder="1234 5678 9012 3456"
            value={details.number}
            onChange={(e) =>
              onChange({ ...details, number: formatCardNumber(e.target.value) })
            }
            className="w-full p-3 pr-12 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-mono tracking-widest"
          />
          <FiCreditCard
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">
          Cardholder Name
        </label>
        <input
          type="text"
          placeholder="Name on card"
          value={details.name}
          onChange={(e) => onChange({ ...details, name: e.target.value })}
          className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">
            Expiry
          </label>
          <input
            type="text"
            placeholder="MM/YY"
            value={details.expiry}
            onChange={(e) =>
              onChange({ ...details, expiry: formatExpiry(e.target.value) })
            }
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-mono"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">
            CVV
          </label>
          <input
            type="password"
            placeholder="•••"
            maxLength={4}
            value={details.cvv}
            onChange={(e) =>
              onChange({
                ...details,
                cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
              })
            }
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-mono"
          />
        </div>
      </div>

      {/* Accepted Cards */}
      <div className="flex items-center gap-2 pt-1">
        <span className="text-xs text-slate-400 font-semibold">Accepted:</span>
        {["VISA", "MC", "AMEX"].map((c) => (
          <span
            key={c}
            className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs font-black rounded"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

// Wallet Payment Form (EasyPaisa / JazzCash)
function WalletForm({
  method,
  details,
  onChange,
}: {
  method: "easypaisa" | "jazzcash";
  details: WalletDetails;
  onChange: (d: WalletDetails) => void;
}) {
  const isEasypaisa = method === "easypaisa";
  const color = isEasypaisa ? "text-green-600" : "text-red-600";
  const bg = isEasypaisa ? "bg-green-50" : "bg-red-50";
  const border = isEasypaisa ? "border-green-200" : "border-red-200";
  const label = isEasypaisa ? "EasyPaisa" : "JazzCash";

  return (
    <div className="space-y-4 mt-4">
      {/* Info Banner */}
      <div className={`${bg} border ${border} rounded-2xl p-4 flex gap-3`}>
        <FiSmartphone className={`${color} shrink-0 mt-0.5`} size={20} />
        <div>
          <p className={`text-sm font-bold ${color}`}>
            Pay via {label} Mobile Account
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Enter your registered {label} number. You will receive a
            confirmation PIN on your phone to complete the payment.
          </p>
        </div>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">
          {label} Mobile Number
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">
            +92
          </span>
          <input
            type="tel"
            placeholder="3xxxxxxxxx"
            value={details.phone}
            onChange={(e) => onChange({ phone: formatPhone(e.target.value) })}
            className="w-full p-3 pl-14 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-mono tracking-wider"
          />
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Enter 11-digit number starting with 03
        </p>
      </div>

      {/* Steps */}
      <div className={`${bg} border ${border} rounded-2xl p-4`}>
        <p
          className={`text-xs font-bold ${color} uppercase tracking-wider mb-3`}
        >
          How it works
        </p>
        {[
          `Enter your ${label} number above`,
          "Click 'Complete Purchase'",
          `You'll get a PIN via SMS on your ${label} number`,
          "Enter the PIN to confirm payment",
        ].map((step, i) => (
          <div key={i} className="flex items-start gap-3 mb-2">
            <span
              className={`w-5 h-5 rounded-full ${
                isEasypaisa ? "bg-green-600" : "bg-red-600"
              } text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5`}
            >
              {i + 1}
            </span>
            <p className="text-xs text-slate-600">{step}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Processing Modal
function ProcessingModal({
  method,
  total,
  onSuccess,
}: {
  method: PaymentMethod;
  total: number;
  onSuccess: () => void;
}) {
  const [step, setStep] = useState<"processing" | "pin" | "success">(
    method === "card" ? "processing" : "pin",
  );
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");

  // Auto-advance card payment after 2s
  React.useEffect(() => {
    if (method === "card") {
      const t = setTimeout(() => setStep("success"), 2000);
      return () => clearTimeout(t);
    }
  }, [method]);

  React.useEffect(() => {
    if (step === "success") {
      const t = setTimeout(onSuccess, 1500);
      return () => clearTimeout(t);
    }
  }, [step, onSuccess]);

  const handlePinSubmit = () => {
    // Simulate: any 4-digit PIN works
    if (pin.length < 4) {
      setPinError("Please enter the 4-digit PIN sent to your phone.");
      return;
    }
    setStep("processing");
    setTimeout(() => setStep("success"), 1500);
  };

  const isEasypaisa = method === "easypaisa";
  const accentColor = isEasypaisa
    ? "text-green-600"
    : method === "jazzcash"
      ? "text-red-600"
      : "text-blue-600";
  const accentBg = isEasypaisa
    ? "bg-green-600"
    : method === "jazzcash"
      ? "bg-red-600"
      : "bg-blue-600";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-sm text-center">
        {step === "processing" && (
          <>
            <div className="w-16 h-16 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin mx-auto mb-6" />
            <h3 className="text-xl font-black text-slate-900">
              Processing Payment
            </h3>
            <p className="text-slate-500 mt-2 text-sm">
              Please wait while we confirm your payment...
            </p>
          </>
        )}

        {step === "pin" && (
          <>
            <div
              className={`w-16 h-16 rounded-full ${accentBg} bg-opacity-10 flex items-center justify-center mx-auto mb-6`}
            >
              <FiSmartphone className={accentColor} size={28} />
            </div>
            <h3 className="text-xl font-black text-slate-900">Enter PIN</h3>
            <p className="text-slate-500 mt-2 text-sm">
              A 4-digit PIN has been sent to your registered{" "}
              {method === "easypaisa" ? "EasyPaisa" : "JazzCash"} number.
            </p>

            <div className="mt-6 space-y-3">
              <input
                type="tel"
                placeholder="Enter 4-digit PIN"
                maxLength={4}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value.replace(/\D/g, "").slice(0, 4));
                  setPinError("");
                }}
                className="w-full p-4 text-center text-2xl font-mono tracking-[1rem] bg-slate-50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
              {pinError && <p className="text-red-500 text-xs">{pinError}</p>}
              <button
                onClick={handlePinSubmit}
                className={`w-full py-3 ${accentBg} text-white font-black rounded-xl hover:opacity-90 transition-opacity`}
              >
                Confirm Payment · ${total.toFixed(2)}
              </button>
              <p className="text-xs text-slate-400">
                Didn't receive PIN?{" "}
                <button className={`font-bold ${accentColor}`}>Resend</button>
              </p>
            </div>
          </>
        )}

        {step === "success" && (
          <>
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <FiCheckCircle className="text-green-600" size={32} />
            </div>
            <h3 className="text-xl font-black text-slate-900">
              Payment Successful!
            </h3>
            <p className="text-slate-500 mt-2 text-sm">
              Your order has been placed. Redirecting...
            </p>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Main Checkout Page ───────────────────────────────────────────────────────
export default function CheckoutPage() {
  const { cart, getTotal } = useCartStore();
  const subtotal = getTotal();
  const shipping = 15.0;
  const total = subtotal + shipping;

  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    zipCode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [cardDetails, setCardDetails] = useState<CardDetails>({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });
  const [walletDetails, setWalletDetails] = useState<WalletDetails>({
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const { data: session } = useSession();
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validate payment fields before showing modal
  const validatePayment = (): string | null => {
    if (paymentMethod === "card") {
      const digits = cardDetails.number.replace(/\s/g, "");
      if (digits.length < 16)
        return "Please enter a valid 16-digit card number.";
      if (!cardDetails.name.trim()) return "Please enter the cardholder name.";
      if (cardDetails.expiry.length < 5)
        return "Please enter a valid expiry date.";
      if (cardDetails.cvv.length < 3) return "Please enter a valid CVV.";
    } else {
      const phone = walletDetails.phone;
      if (phone.length < 11 || !phone.startsWith("03")) {
        return "Please enter a valid 11-digit mobile number starting with 03.";
      }
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!session?.user?.id) {
      alert("Please log in to complete your purchase.");
      router.push("/login");
      return;
    }

    const paymentError = validatePayment();
    if (paymentError) {
      alert(paymentError);
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        items: cart,
        shippingAddress: {
          street: formData.address,
          city: formData.city,
          zipCode: formData.zipCode,
        },
        totalAmount: total,
        userId: session.user.id,
        paymentMethod,
      };

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        setShowModal(true); // Show payment processing modal
      } else {
        const error = await response.json();
        alert(`Order failed: ${error.error}`);
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Called when payment modal confirms success
  const handlePaymentSuccess = () => {
    useCartStore.getState().clearCart();
    window.location.href = "/checkout/success";
  };

  return (
    <>
      {showModal && (
        <ProcessingModal
          method={paymentMethod}
          total={total}
          onSuccess={handlePaymentSuccess}
        />
      )}

      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* ── Left Column ── */}
          <div className="space-y-8">
            <div>
              <Link
                href="/cart"
                className="text-blue-600 flex items-center gap-2 mb-6 font-bold hover:underline"
              >
                <FiArrowLeft /> Back to Cart
              </Link>
              <h1 className="text-3xl font-black text-slate-900">Checkout</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Shipping Info */}
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FiTruck className="text-blue-600" /> Shipping Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    name="firstName"
                    placeholder="First Name"
                    onChange={handleInputChange}
                    className="p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    required
                    name="lastName"
                    placeholder="Last Name"
                    onChange={handleInputChange}
                    className="p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <input
                  required
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  onChange={handleInputChange}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <input
                  required
                  name="address"
                  placeholder="Shipping Address"
                  onChange={handleInputChange}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <div className="grid grid-cols-2 gap-4">
                  <input
                    required
                    name="city"
                    placeholder="City"
                    onChange={handleInputChange}
                    className="p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <input
                    required
                    name="zipCode"
                    placeholder="ZIP Code"
                    onChange={handleInputChange}
                    className="p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              {/* Payment Section */}
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FiCreditCard className="text-blue-600" /> Payment Method
                </h2>

                {/* Payment Method Tabs */}
                <div className="grid grid-cols-3 gap-3">
                  <PaymentTab
                    id="card"
                    active={paymentMethod === "card"}
                    onClick={() => setPaymentMethod("card")}
                    icon={<FiCreditCard size={22} />}
                    label="Card"
                    color="text-blue-600 bg-blue-50 border-blue-500"
                  />
                  <PaymentTab
                    id="easypaisa"
                    active={paymentMethod === "easypaisa"}
                    onClick={() => setPaymentMethod("easypaisa")}
                    icon={
                      <span className="text-lg font-black leading-none">
                        EP
                      </span>
                    }
                    label="EasyPaisa"
                    color="text-green-600 bg-green-50 border-green-500"
                  />
                  <PaymentTab
                    id="jazzcash"
                    active={paymentMethod === "jazzcash"}
                    onClick={() => setPaymentMethod("jazzcash")}
                    icon={
                      <span className="text-lg font-black leading-none">
                        JC
                      </span>
                    }
                    label="JazzCash"
                    color="text-red-600 bg-red-50 border-red-500"
                  />
                </div>

                {/* Dynamic Payment Form */}
                {paymentMethod === "card" && (
                  <CardForm details={cardDetails} onChange={setCardDetails} />
                )}
                {paymentMethod === "easypaisa" && (
                  <WalletForm
                    method="easypaisa"
                    details={walletDetails}
                    onChange={setWalletDetails}
                  />
                )}
                {paymentMethod === "jazzcash" && (
                  <WalletForm
                    method="jazzcash"
                    details={walletDetails}
                    onChange={setWalletDetails}
                  />
                )}

                {/* Security Badge */}
                <div className="flex items-center gap-2 pt-2 text-slate-400 text-xs font-semibold">
                  <FiLock size={14} />
                  <span>
                    256-bit SSL encryption · Your payment info is secure
                  </span>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading || cart.length === 0}
                  className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    <>
                      <FiLock size={18} />
                      Pay ${total.toFixed(2)} ·{" "}
                      {paymentMethod === "card"
                        ? "Card"
                        : paymentMethod === "easypaisa"
                          ? "EasyPaisa"
                          : "JazzCash"}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* ── Right Column: Order Summary ── */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 max-h-80 overflow-y-auto mb-6 pr-2">
                {cart.map((item) => (
                  <div key={item._id} className="flex items-center gap-4">
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover bg-slate-100"
                      />
                      <span className="absolute -top-2 -right-2 bg-slate-900 text-white text-xs w-6 h-6 flex items-center justify-center rounded-full font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-bold text-slate-800">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-sm font-black text-slate-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-100 pt-6 space-y-3">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Shipping</span>
                  <span className="font-bold text-slate-900">
                    ${shipping.toFixed(2)}
                  </span>
                </div>

                {/* Payment Method Badge */}
                <div className="flex justify-between text-slate-500">
                  <span>Payment via</span>
                  <span
                    className={`text-xs font-black px-2 py-1 rounded-full ${
                      paymentMethod === "card"
                        ? "bg-blue-50 text-blue-600"
                        : paymentMethod === "easypaisa"
                          ? "bg-green-50 text-green-600"
                          : "bg-red-50 text-red-600"
                    }`}
                  >
                    {paymentMethod === "card"
                      ? "Credit/Debit Card"
                      : paymentMethod === "easypaisa"
                        ? "EasyPaisa"
                        : "JazzCash"}
                  </span>
                </div>

                <div className="flex justify-between text-xl font-black pt-4 border-t border-slate-100">
                  <span>Total</span>
                  <span className="text-blue-600">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
