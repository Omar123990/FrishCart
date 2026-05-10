"use client";

import Link from "next/link";

export default function TermsPage() {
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
            <span className="text-white font-medium">Terms of Service</span>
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
                  d="M14 2H6C4.9 2 4.01 2.9 4.01 4L4 20C4 21.1 4.89 22 5.99 22H18C19.1 22 20 21.1 20 20V8L14 2ZM16 18H8V16H16V18ZM16 14H8V12H16V14ZM13 9V3.5L18.5 9H13Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Terms of Service
              </h1>
              <p className="text-white/80 mt-1">
                Please read these terms carefully before using our service
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="prose prose-gray max-w-none">
              <p className="text-sm text-gray-500 mb-6">
                Last updated: March 10, 2024
              </p>

              <h2>Acceptance of Terms</h2>
              <p>
                By accessing and using FreshCart, you accept and agree to be
                bound by the terms and provision of this agreement. If you do
                not agree to abide by the above terms, please do not use this
                service.
              </p>

              <h2>Use License</h2>
              <p>
                Permission is granted to temporarily use FreshCart for personal,
                non-commercial transitory viewing only. This is the grant of a
                license, not a transfer of title, and under this license you may
                not:
              </p>
              <ul>
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose</li>
                <li>Attempt to decompile or reverse engineer any software</li>
                <li>Remove any copyright or other proprietary notations</li>
              </ul>

              <h2>User Accounts</h2>
              <p>
                When you create an account with us, you must provide information
                that is accurate, complete, and current at all times. You are
                responsible for safeguarding the password and for all activities
                that occur under your account.
              </p>

              <h2>Products and Pricing</h2>
              <p>
                All prices are subject to change without notice. We reserve the
                right to modify or discontinue products without notice. We
                strive to display accurate pricing information, but errors may
                occur.
              </p>

              <h2>Shipping and Delivery</h2>
              <p>
                We will make reasonable efforts to deliver products within the
                estimated timeframe. However, delivery dates are estimates only
                and we are not liable for delays.
              </p>

              <h2>Returns and Refunds</h2>
              <p>
                Items may be returned within 14 days of delivery in accordance
                with our return policy. Refunds will be processed to the
                original payment method within 3-5 business days after receipt
                of the returned item.
              </p>

              <h2>Limitation of Liability</h2>
              <p>
                In no event shall FreshCart or its suppliers be liable for any
                damages (including, without limitation, damages for loss of data
                or profit, or due to business interruption) arising out of the
                use or inability to use the materials on our website.
              </p>

              <h2>Contact Information</h2>
              <p>
                If you have any questions about these Terms of Service, please
                contact us at:
              </p>
              <p>
                Email: legal@freshcart.com
                <br />
                Phone: +1 (800) 123-4567
                <br />
                Address: 123 Commerce Street, New York, NY 10001
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
