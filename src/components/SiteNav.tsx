'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

type NavItem = {
  href: string;
  label: string;
};

type SiteNavProps = {
  active: 'home' | 'pricing' | 'blog';
};

const APP_STORE_URL = 'https://apps.apple.com/us/app/igbo-made-easy/id6773379343';
const CONTACT_URL = 'https://tally.so/r/1ApLk1';

const navItems: NavItem[] = [
  { href: '/pricing', label: 'Pricing' },
  { href: '/blog', label: 'Blog' }
];

export default function SiteNav({ active }: SiteNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="mx-auto max-w-5xl rounded-full border border-white/10 bg-[rgba(24,24,24,0.72)] px-3 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.38)] backdrop-blur-2xl">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 pl-2" onClick={() => setOpen(false)}>
            <Image src="/images/logo.png" alt="IgboMadeEasy" width={22} height={22} className="rounded-full" />
            <span className="text-sm font-semibold text-white">IgboMadeEasy</span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => {
              const isActive =
                (active === 'pricing' && item.href === '/pricing') ||
                (active === 'blog' && item.href === '/blog');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm transition ${isActive ? 'text-white' : 'text-white/75 hover:text-white'}`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a href={CONTACT_URL} target="_blank" rel="noreferrer" className="text-sm text-white/75 transition hover:text-white">
              Contact
            </a>
          </nav>

          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-[color:var(--accent-color)] px-4 py-2 text-xs font-semibold text-[#111111] transition hover:bg-white md:inline-block"
          >
            Download for free
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative h-9 w-9 rounded-full border border-white/15 bg-white/5 md:hidden"
          >
            <span className={`absolute left-2 right-2 top-[11px] h-[2px] bg-white transition ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
            <span className={`absolute left-2 right-2 top-[16px] h-[2px] bg-white transition ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-2 right-2 top-[21px] h-[2px] bg-white transition ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
          </button>
        </div>

        <div className={`overflow-hidden transition-all duration-300 md:hidden ${open ? 'max-h-56 pt-3' : 'max-h-0'}`}>
          <div className="space-y-1 rounded-2xl border border-white/10 bg-black/20 p-2 backdrop-blur-xl">
            <Link
              href="/"
              className={`block rounded-xl px-3 py-2 text-sm ${active === 'home' ? 'bg-white/15 text-white' : 'text-white/85 hover:bg-white/10'}`}
              onClick={() => setOpen(false)}
            >
              Home
            </Link>
            <Link href="/pricing" className="block rounded-xl px-3 py-2 text-sm text-white/85 hover:bg-white/10" onClick={() => setOpen(false)}>
              Pricing
            </Link>
            <Link href="/blog" className="block rounded-xl px-3 py-2 text-sm text-white/85 hover:bg-white/10" onClick={() => setOpen(false)}>
              Blog
            </Link>
            <a href={CONTACT_URL} target="_blank" rel="noreferrer" className="block rounded-xl px-3 py-2 text-sm text-white/85 hover:bg-white/10">
              Contact
            </a>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-1 block rounded-xl bg-[color:var(--accent-color)] px-3 py-2 text-sm font-semibold text-[#111111]"
            >
              Download for free
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
