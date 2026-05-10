"use client";

import Link from "next/link";

export default function ReturnsPage() {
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
            <span className="text-white font-medium">Returns & Refunds</span>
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
                  d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Returns & Refunds
              </h1>
              <p className="text-white/80 mt-1">
                Learn about our return policy and refund process
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Return Policy
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  14-Day Return Window
                </h3>
                <p className="text-gray-600">
                  You have 14 days from the date of delivery to return eligible
                  items. Items must be unused, in original packaging, and with
                  all tags attached.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Eligible Items
                </h3>
                <p className="text-gray-600">
                  Most items are eligible for return, except for personal care
                  items, perishable goods, and items marked as final sale.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Return Process
                </h3>
                <ol className="list-decimal list-inside text-gray-600 space-y-1">
                  <li>Contact our support team to initiate a return</li>
                  <li>Receive a return authorization and shipping label</li>
                  <li>Pack the item securely in its original packaging</li>
                  <li>Ship the item back using the provided label</li>
                  <li>Receive refund once the item is processed</li>
                </ol>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Refund Process
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-sm font-semibold text-green-600">
                    1
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Processing Time
                  </h3>
                  <p className="text-gray-600">
                    Refunds are processed within 3-5 business days after
                    receiving your return.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-sm font-semibold text-green-600">
                    2
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Refund Method</h3>
                  <p className="text-gray-600">
                    Refunds are issued to the original payment method. Credit
                    card refunds may take 5-7 business days to appear on your
                    statement.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-sm font-semibold text-green-600">
                    3
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Shipping Costs
                  </h3>
                  <p className="text-gray-600">
                    Return shipping costs are covered for defective items. For
                    other returns, customers are responsible for return shipping
                    unless otherwise specified.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Need to Return an Item?
            </h2>
            <p className="text-gray-600 mb-6">
              Contact our support team to start the return process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors"
              >
                Start Return
              </Link>
              <a
                href="mailto:support@freshcart.com"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
              >
                Email Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
