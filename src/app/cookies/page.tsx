"use client";

import Link from "next/link";

export default function CookiesPage() {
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
            <span className="text-white font-medium">Cookie Policy</span>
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
                  d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13 17H11V15H13V17ZM13 13H11V7H13V13Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Cookie Policy
              </h1>
              <p className="text-white/80 mt-1">
                How we use cookies and similar technologies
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

              <h2>What Are Cookies</h2>
              <p>
                Cookies are small text files that are stored on your computer or
                mobile device when you visit our website. They help us provide
                you with a better browsing experience and allow certain features
                to work properly.
              </p>

              <h2>How We Use Cookies</h2>
              <p>We use cookies for the following purposes:</p>
              <ul>
                <li>
                  <strong>Essential Cookies:</strong> Required for the website
                  to function properly
                </li>
                <li>
                  <strong>Analytics Cookies:</strong> Help us understand how
                  visitors use our website
                </li>
                <li>
                  <strong>Functional Cookies:</strong> Remember your preferences
                  and settings
                </li>
                <li>
                  <strong>Marketing Cookies:</strong> Used to deliver relevant
                  advertisements
                </li>
              </ul>

              <h2>Types of Cookies We Use</h2>

              <h3>Essential Cookies</h3>
              <p>
                These cookies are necessary for the website to function and
                cannot be switched off in our systems. They are usually only set
                in response to actions made by you which amount to a request for
                services.
              </p>

              <h3>Analytics Cookies</h3>
              <p>
                These cookies allow us to count visits and traffic sources so we
                can measure and improve the performance of our site. They help
                us to know which pages are the most and least popular.
              </p>

              <h3>Functional Cookies</h3>
              <p>
                These cookies enable the website to provide enhanced
                functionality and personalization. They may be set by us or by
                third-party providers whose services we have added to our pages.
              </p>

              <h3>Marketing Cookies</h3>
              <p>
                These cookies may be set through our site by our advertising
                partners. They may be used by those companies to build a profile
                of your interests and show you relevant adverts on other sites.
              </p>

              <h2>Managing Cookies</h2>
              <p>
                You can control and manage cookies in various ways. Most web
                browsers automatically accept cookies, but you can modify your
                browser settings to decline cookies if you prefer. However, this
                may prevent you from taking full advantage of the website.
              </p>

              <h2>Third-Party Cookies</h2>
              <p>
                In some special cases we also use cookies provided by trusted
                third parties. The following section details which third-party
                cookies you might encounter through this site:
              </p>
              <ul>
                <li>Google Analytics - for website analytics</li>
                <li>Social media plugins - for social sharing functionality</li>
                <li>Payment processors - for secure payment processing</li>
              </ul>

              <h2>Contact Us</h2>
              <p>
                If you have any questions about our use of cookies, please
                contact us at:
              </p>
              <p>
                Email: privacy@freshcart.com
                <br />
                Phone: +1 (800) 123-4567
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
