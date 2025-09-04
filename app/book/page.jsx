"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function BookPage() {
  const [form, setForm] = useState({ name: "", email: "", tickets: 1 });
  const [isRazorpayReady, setIsRazorpayReady] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [fadeOut, setFadeOut] = useState(false); // animation state

  // Load Razorpay script on mount
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => setIsRazorpayReady(true);
    document.body.appendChild(script);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isRazorpayReady) {
      toast.error("Razorpay SDK not ready yet. Please try again in a moment.");
      return;
    }

    setIsProcessing(true);

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const order = await res.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: "INR",
        name: "EventX Ticket",
        description: "Book your ticket",
        order_id: order.id,
        handler: async function (response) {
          const verifyRes = await fetch("/api/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...response, form }),
          });
          const result = await verifyRes.json();

          if (result.success) {
            toast.success(`Booking confirmed! Ticket ID sent to your Gmail`, {
              duration: 6000,
            });

            // Start fade-out animation
            setFadeOut(true);

            // Wait for animation (500ms) then redirect
            setTimeout(() => {
              window.location.href = "/";
            }, 6000);
          } else {
            toast.error("Payment verification failed!");
          }
        },
        prefill: { name: form.name, email: form.email },
        theme: { color: "#6366F1" },
      };

      new window.Razorpay(options).open();
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-200 via-pink-100 to-yellow-100 p-6">
      <div
        className={`bg-white shadow-2xl rounded-3xl p-10 w-full max-w-md transition-opacity duration-500 ${
          fadeOut ? "opacity-0" : "opacity-100"
        }`}
      >
        <h1 className="text-4xl font-extrabold text-center text-purple-700 mb-6">
          Book Your Ticket
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border-2 border-purple-300 rounded-xl focus:outline-none focus:border-purple-500 shadow-sm transition"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 border-2 border-purple-300 rounded-xl focus:outline-none focus:border-purple-500 shadow-sm transition"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="number"
            min="1"
            className="p-3 border-2 border-purple-300 rounded-xl focus:outline-none focus:border-purple-500 shadow-sm transition"
            value={form.tickets}
            onChange={(e) => setForm({ ...form, tickets: e.target.value })}
            required
          />

          <button
            type="submit"
            disabled={!isRazorpayReady || isProcessing}
            className="relative inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl shadow-lg hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <svg
                className="animate-spin h-5 w-5 mr-3 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                />
              </svg>
            ) : null}
            {isProcessing ? "Processing..." : "Pay & Book"}
          </button>
        </form>
      </div>
    </div>
  );
}
