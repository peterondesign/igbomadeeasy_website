'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function PricingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#131313' }}>
      {/* Navigation */}
      <nav className="relative flex items-center justify-between px-6 py-4 border-b border-gray-800">
        <Link href="/" className="flex items-center gap-2">
          <img src="/images/logo.png" alt="IgboMadeEasy Logo" className="w-8 h-8" />
          <span className="font-semibold text-white">IgboMadeEasy</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm text-gray-300 hover:text-white transition">Home</Link>
          <Link href="/pricing" className="text-sm" style={{ color: '#FFDE92' }}>Pricing</Link>
          <a href="#" className="text-sm text-gray-300 hover:text-white transition">About</a>
          <a href="#" className="text-sm text-gray-300 hover:text-white transition">Contact</a>
        </div>
        
        <button className="hidden md:inline-flex text-white px-4 py-2 rounded text-sm font-medium border" style={{ borderColor: '#FFDE92', color: '#FFDE92' }}>
          Download
        </button>

        <button
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-700"
          style={{ backgroundColor: 'rgba(255, 222, 146, 0.06)' }}
          aria-label="Toggle mobile menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <span className="sr-only">Menu</span>
          <div className="relative w-5 h-4">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-white transition-transform duration-300 ${mobileMenuOpen ? 'translate-y-1.5 rotate-45' : ''}`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-5 bg-white transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}
            />
            <span
              className={`absolute left-0 top-3 h-0.5 w-5 bg-white transition-transform duration-300 ${mobileMenuOpen ? '-translate-y-1.5 -rotate-45' : ''}`}
            />
          </div>
        </button>

        <div
          className={`md:hidden absolute left-4 right-4 top-full mt-3 rounded-2xl border border-gray-700 overflow-hidden transition-all duration-300 z-30 ${
            mobileMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
          style={{ backgroundColor: 'rgba(19, 19, 19, 0.95)', backdropFilter: 'blur(8px)' }}
        >
          <div className="p-4 space-y-1">
            <Link href="/" className="block px-4 py-3 rounded-lg text-gray-200 hover:text-white hover:bg-gray-800/60 transition" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
            <Link href="/pricing" className="block px-4 py-3 rounded-lg text-white" style={{ backgroundColor: 'rgba(255, 222, 146, 0.12)' }} onClick={() => setMobileMenuOpen(false)}>
              Pricing
            </Link>
            <a href="#" className="block px-4 py-3 rounded-lg text-gray-200 hover:text-white hover:bg-gray-800/60 transition" onClick={() => setMobileMenuOpen(false)}>
              About
            </a>
            <a href="#" className="block px-4 py-3 rounded-lg text-gray-200 hover:text-white hover:bg-gray-800/60 transition" onClick={() => setMobileMenuOpen(false)}>
              Contact
            </a>
            <button className="w-full mt-2 py-3 rounded-lg font-semibold text-black" style={{ backgroundColor: '#FFDE92' }}>
              Download
            </button>
          </div>
        </div>
      </nav>

      {/* Pricing Section */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">
            Learn Igbo at Your Own Pace
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose the plan that works best for you. Start free and upgrade anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <div className="rounded-2xl p-8 border border-gray-700 hover:border-gray-600 transition">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Free</h2>
              <p className="text-gray-400 text-sm">Perfect for getting started</p>
            </div>

            <div className="mb-8">
              <span className="text-4xl font-bold text-white">$0</span>
              <span className="text-gray-400 ml-2">forever</span>
            </div>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <span style={{ color: '#FFDE92' }} className="font-bold text-lg">✓</span>
                <span className="text-gray-300">5 interactive lessons</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: '#FFDE92' }} className="font-bold text-lg">✓</span>
                <span className="text-gray-300">Basic vocabulary builder</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: '#FFDE92' }} className="font-bold text-lg">✓</span>
                <span className="text-gray-300">Pronunciation guide</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: '#FFDE92' }} className="font-bold text-lg">✓</span>
                <span className="text-gray-300">Offline access to lessons</span>
              </li>
            </ul>

            <button className="w-full py-3 rounded-lg font-semibold text-black transition" style={{ backgroundColor: '#FFDE92' }}>
              Get Started
            </button>
          </div>

          {/* Premium Plan */}
          <div className="rounded-2xl p-8 border-2 relative overflow-hidden" style={{ borderColor: '#FFDE92', backgroundColor: 'rgba(255, 222, 146, 0.05)' }}>
            <div className="absolute top-0 right-0 px-4 py-2 text-sm font-bold" style={{ backgroundColor: '#FFDE92', color: '#131313' }}>
              MOST POPULAR
            </div>

            <div className="mb-6 mt-6">
              <h2 className="text-2xl font-bold text-white mb-2">Premium</h2>
              <p className="text-gray-400 text-sm">For serious learners</p>
            </div>

            <div className="mb-8">
              <div className="mb-4">
                <span className="text-lg text-gray-400">Monthly:</span>
                <div>
                  <span className="text-4xl font-bold text-white">$7.99</span>
                  <span className="text-gray-400 ml-2">/month</span>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-700">
                <span className="text-lg text-gray-400">Yearly (Save 17%):</span>
                <div>
                  <span className="text-4xl font-bold" style={{ color: '#FFDE92' }}>$79.99</span>
                  <span className="text-gray-400 ml-2">/year</span>
                </div>
              </div>
            </div>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <span style={{ color: '#FFDE92' }} className="font-bold text-lg">✓</span>
                <span className="text-gray-300">All lessons (30+ lessons)</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: '#FFDE92' }} className="font-bold text-lg">✓</span>
                <span className="text-gray-300">Daily practice reminders</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: '#FFDE92' }} className="font-bold text-lg">✓</span>
                <span className="text-gray-300">Advanced pronunciation practice</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: '#FFDE92' }} className="font-bold text-lg">✓</span>
                <span className="text-gray-300">Grammar deep-dives</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: '#FFDE92' }} className="font-bold text-lg">✓</span>
                <span className="text-gray-300">Cultural insights</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: '#FFDE92' }} className="font-bold text-lg">✓</span>
                <span className="text-gray-300">Progress analytics</span>
              </li>
              <li className="flex items-start gap-3">
                <span style={{ color: '#FFDE92' }} className="font-bold text-lg">✓</span>
                <span className="text-gray-300">Ad-free experience</span>
              </li>
            </ul>

            <button className="w-full py-3 rounded-lg font-semibold text-black transition hover:opacity-90" style={{ backgroundColor: '#FFDE92' }}>
              Upgrade to Premium
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Frequently Asked Questions</h3>
          
          <div className="space-y-4">
            <div className="rounded-lg border border-gray-700 p-6 hover:border-gray-600 transition">
              <h4 className="font-semibold text-white mb-2">Can I switch plans anytime?</h4>
              <p className="text-gray-400">{"Yes! You can upgrade or downgrade your plan at any time. If you're upgrading, you'll be charged the difference prorated."}</p>
            </div>

            <div className="rounded-lg border border-gray-700 p-6 hover:border-gray-600 transition">
              <h4 className="font-semibold text-white mb-2">Is there a free trial for Premium?</h4>
              <p className="text-gray-400">We offer a 7-day free trial of Premium so you can experience all features before committing.</p>
            </div>

            <div className="rounded-lg border border-gray-700 p-6 hover:border-gray-600 transition">
              <h4 className="font-semibold text-white mb-2">{"What's included in daily reminders?"}</h4>
              <p className="text-gray-400">{"Daily reminders help you practice consistently. You'll get personalized lesson suggestions based on your learning pace and preferences."}</p>
            </div>

            <div className="rounded-lg border border-gray-700 p-6 hover:border-gray-600 transition">
              <h4 className="font-semibold text-white mb-2">{"Can I cancel anytime?"}</h4>
              <p className="text-gray-400">{"Absolutely! Cancel your subscription anytime from your account settings. No questions asked."}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-20 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500 text-sm">
          <p>&copy; 2026 IgboMadeEasy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
