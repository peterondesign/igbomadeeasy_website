'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const characters = [
    {
      name: 'Chioma',
      role: 'Your guide to Igbo culture',
      emoji: '👩‍🎓',
      description: 'Expert in cultural nuances and traditions'
    },
    {
      name: 'Chinedu',
      role: 'Native Igbo speaker',
      emoji: '👨‍💼',
      description: 'Master of pronunciation and grammar'
    },
    {
      name: 'Ngozi',
      role: 'Daily practice coach',
      emoji: '👩‍🏫',
      description: 'Keeps you motivated and on track'
    },
    {
      name: 'Emeka',
      role: 'Conversational expert',
      emoji: '👨‍💬',
      description: 'Helps you speak with confidence'
    }
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#131313' }}>
      {/* Navigation */}
      <nav className="relative flex items-center justify-between px-6 py-4 border-b border-gray-800">
        <Link href="/" className="flex items-center gap-2">
          <img src="/images/logo.png" alt="IgboMadeEasy Logo" className="w-8 h-8" />
          <span className="font-semibold text-white">IgboMadeEasy</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm text-white hover:text-gray-300 transition">Home</Link>
          <Link href="/pricing" className="text-sm text-gray-300 hover:text-white transition">Pricing</Link>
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
            <Link href="/" className="block px-4 py-3 rounded-lg text-white" style={{ backgroundColor: 'rgba(255, 222, 146, 0.12)' }} onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
            <Link href="/pricing" className="block px-4 py-3 rounded-lg text-gray-200 hover:text-white hover:bg-gray-800/60 transition" onClick={() => setMobileMenuOpen(false)}>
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

      {/* Hero Section */}
      <section className="px-6 py-20 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex-1 pr-12">
          <h1 className="text-5xl font-bold leading-tight mb-4 text-white">
            Speak <span style={{ backgroundColor: '#FFDE92', color: '#131313' }} className="px-2">Igbo</span> confidently from Day One
          </h1>
          
          <p className="text-gray-400 text-lg mb-8">
            Learn Igbo with interactive lessons, daily practice reminders, and personalized guidance from native speakers. Start your journey to fluency today.
          </p>
          
          <div className="flex gap-4 mb-12">
            <button className="text-white px-6 py-3 rounded font-medium border-2" style={{ borderColor: '#FFDE92', backgroundColor: '#FFDE92', color: '#131313' }}>
              Start Learning Free
            </button>
            <Link href="/pricing" className="border-2 px-6 py-3 rounded font-medium text-white hover:bg-gray-900 transition" style={{ borderColor: '#FFDE92' }}>
              View Pricing
            </Link>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-gray-800 flex items-center justify-center text-white font-bold">C</div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-gray-800 flex items-center justify-center text-white font-bold">N</div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 border-2 border-gray-800 flex items-center justify-center text-white font-bold">E</div>
            </div>
            <span className="text-sm text-gray-400">Join <strong className="text-white"> learners</strong> worldwide</span>
          </div>
        </div>
        
        {/* Hero Image */}
        <div className="flex-1 flex items-center justify-center">
          <img
            src="/images/hero.png"
            alt="IgboMadeEasy App"
            className="w-1/2 rounded-2xl"
            onError={(e) => { (e.target as HTMLImageElement).src = '/images/hero-placeholder.svg'; }}
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center text-white">Our features</h2>
          <p className="text-center text-gray-400 mb-12">
            Learn with the best tools available. Our platform offers everything you need to master Igbo.
          </p>

          {/* Four-block panel */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition" style={{ backgroundColor: 'rgba(255, 222, 146, 0.05)' }}>
              <img src="/images/lessons-icon.svg" alt="Lessons" className="w-8 h-8 mb-3" />
              <h3 className="font-semibold text-white mb-2">30+ Lessons</h3>
              <p className="text-sm text-gray-400">From beginner to advanced</p>
            </div>
            <div className="rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition" style={{ backgroundColor: 'rgba(255, 222, 146, 0.05)' }}>
              <img src="/images/pronunciation-icon.svg" alt="Pronunciation" className="w-8 h-8 mb-3" />
              <h3 className="font-semibold text-white mb-2">Pronunciation</h3>
              <p className="text-sm text-gray-400">Native speaker audio</p>
            </div>
            <div className="rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition" style={{ backgroundColor: 'rgba(255, 222, 146, 0.05)' }}>
              <img src="/images/offline-icon.svg" alt="Offline Mode" className="w-8 h-8 mb-3" />
              <h3 className="font-semibold text-white mb-2">Offline Mode</h3>
              <p className="text-sm text-gray-400">Learn anywhere, anytime</p>
            </div>
            <div className="rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition" style={{ backgroundColor: 'rgba(255, 222, 146, 0.05)' }}>
              <img src="/images/reminders-icon.svg" alt="Daily Reminders" className="w-8 h-8 mb-3" />
              <h3 className="font-semibold text-white mb-2">Daily Reminders</h3>
              <p className="text-sm text-gray-400">Stay consistent with goals</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-lg p-8 border border-gray-700" style={{ backgroundColor: 'rgba(255, 222, 146, 0.03)' }}>
              <h3 className="text-xl font-bold text-white mb-2">Real-time sync</h3>
              <p className="text-gray-400 mb-8">
                Learn Igbo with real-time synchronization across all your devices. Your progress is saved instantly.
              </p>
            </div>
            
            <div className="rounded-lg p-8 border border-gray-700" style={{ backgroundColor: 'rgba(255, 222, 146, 0.03)' }}>
              <h3 className="text-xl font-bold text-white mb-2">Easy organization</h3>
              <p className="text-gray-400 mb-8">
                Organize your lessons by category, difficulty level, and learning goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="px-6 py-20 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose IgboMadeEasy?</h2>
            <p className="text-gray-400 text-lg">Everything you need to become fluent in Igbo</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl border border-gray-700">
              <img src="/images/spaced-repetition-icon.svg" alt="Spaced Repetition" className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Spaced Repetition</h3>
              <p className="text-gray-400">
                Our algorithm intelligently spaces out your reviews to maximize retention and build long-term memory.
              </p>
            </div>

            <div className="p-8 rounded-2xl border border-gray-700">
              <img src="/images/personalized-icon.svg" alt="Personalized Learning" className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Personalized Learning</h3>
              <p className="text-gray-400">
                Lessons adapt to your learning pace and style, ensuring you stay engaged and making progress.
              </p>
            </div>

            <div className="p-8 rounded-2xl border border-gray-700">
              <img src="/images/cultural-icon.svg" alt="Cultural Context" className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Cultural Context</h3>
              <p className="text-gray-400">
                Learn not just the language, but the rich culture and traditions behind Igbo communication.
              </p>
            </div>

            <div className="p-8 rounded-2xl border border-gray-700">
              <img src="/images/progress-icon.svg" alt="Progress Tracking" className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Progress Tracking</h3>
              <p className="text-gray-400">
                Detailed analytics show your progress, identify weak areas, and celebrate your achievements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 border-t border-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Learn Igbo?</h2>
          <p className="text-gray-400 text-lg mb-8">Start with our free plan and unlock the beauty of the Igbo language. No credit card required.</p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="px-8 py-4 rounded-lg font-semibold text-black transition hover:opacity-90" style={{ backgroundColor: '#FFDE92' }}>
              Start Free Today
            </button>
            <Link href="/pricing" className="px-8 py-4 rounded-lg font-semibold border-2 text-white hover:bg-gray-900 transition" style={{ borderColor: '#FFDE92' }}>
              See Pricing Plans
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-4">IgboMadeEasy</h4>
              <p className="text-gray-400 text-sm">Learn Igbo at your own pace with interactive lessons and daily practice reminders.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="/pricing" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Download</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2026 IgboMadeEasy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}