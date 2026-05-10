"use client";

import { useState } from "react";
import Link from "next/link";

interface TrackingUpdate {
  date: string;
  status: string;
  location: string;
}

interface TrackingResult {
  orderNumber: string;
  status: string;
  estimatedDelivery: string;
  trackingNumber: string;
  updates: TrackingUpdate[];
}

export default function TrackPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [trackingResult, setTrackingResult] = useState<TrackingResult | null>(
    null,
  );
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock tracking data
    setTrackingResult({
      orderNumber,
      status: "In Transit",
      estimatedDelivery: "March 15, 2024",
      trackingNumber: "TRK123456789",
      updates: [
        { date: "March 10, 2024", status: "Order Placed", location: "Online" },
        { date: "March 11, 2024", status: "Processing", location: "Warehouse" },
        {
          date: "March 12, 2024",
          status: "Shipped",
          location: "Distribution Center",
        },
        { date: "March 13, 2024", status: "In Transit", location: "En Route" },
      ],
    });

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="bg-linear-to-br from-green-600 via-green-500 to-green-400 text-white">
        <div className="container mx-auto px-4 py-10 sm:py-12">
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
            <Link
              className="hover:text-white transition-colors duration-200"
              href="/"
            >
              Home
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white font-medium">Track Order</span>
          </nav>

          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M20 8H17V4H3C1.9 4 1 4.9 1 6V17H3C3 18.66 4.34 20 6 20S9 18.66 9 17H15C15 18.66 16.34 20 18 20S21 18.66 21 17H23V12L20 8Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Track Your Order
              </h1>
              <p className="text-white/80 mt-1">
                Enter your order details to track your package
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Track Your Package
            </h2>

            <form onSubmit={handleTrack} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Order Number
                </label>
                <input
                  type="text"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
                  placeholder="Enter your order number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
                  placeholder="Enter the email used for order"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 shadow-lg shadow-green-600/25"
              >
                {loading ? "Tracking..." : "Track Order"}
              </button>
            </form>
          </div>

          {trackingResult && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Order #{trackingResult.orderNumber}
              </h3>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <p className="font-semibold text-gray-900">
                    {trackingResult.status}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Estimated Delivery</p>
                  <p className="font-semibold text-gray-900">
                    {trackingResult.estimatedDelivery}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-500">Tracking Number</p>
                  <p className="font-semibold text-gray-900">
                    {trackingResult.trackingNumber}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900">
                  Tracking Updates
                </h4>
                {trackingResult.updates.map(
                  (update: TrackingUpdate, index: number) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-b-0"
                    >
                      <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">
                          {update.status}
                        </p>
                        <p className="text-sm text-gray-500">
                          {update.date} • {update.location}
                        </p>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          )}

          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">
              Can&apos;t find your order? Check your account or contact support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/account"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors"
              >
                View Orders
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
