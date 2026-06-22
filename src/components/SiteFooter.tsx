import Link from 'next/link';

const APP_STORE_URL = 'https://apps.apple.com/us/app/igbo-made-easy/id6773379343';
const CONTACT_URL = 'https://tally.so/r/1ApLk1';

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-[#181818]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8">
        <p className="text-sm text-white/70">© 2026 IgboMadeEasy</p>

        <nav className="flex flex-wrap items-center gap-5 text-sm font-semibold text-white/80">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <Link href="/pricing" className="hover:text-white">
            Pricing
          </Link>
          <Link href="/blog" className="hover:text-white">
            Blog
          </Link>
          <Link href="/terms" className="hover:text-white">
            Terms
          </Link>
          <Link href="/privacy" className="hover:text-white">
            Privacy
          </Link>
          <a href={CONTACT_URL} target="_blank" rel="noreferrer" className="hover:text-white">
            Contact
          </a>
          <a href={APP_STORE_URL} target="_blank" rel="noreferrer" className="hover:text-white">
            Download for free
          </a>
        </nav>
      </div>
    </footer>
  );
}