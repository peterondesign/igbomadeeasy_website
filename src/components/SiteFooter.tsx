import Link from 'next/link';

const APP_STORE_URL = 'https://apps.apple.com/us/app/igbo-made-easy/id6773379343';
const CONTACT_URL = 'https://tally.so/r/1ApLk1';

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-black/10 bg-[#efefef]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8">
        <p className="text-sm text-[#334155]">© 2026 IgboMadeEasy</p>

        <nav className="flex flex-wrap items-center gap-5 text-sm font-semibold text-[#1f2f57]">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <Link href="/pricing" className="hover:text-black">
            Pricing
          </Link>
          <Link href="/blog" className="hover:text-black">
            Blog
          </Link>
          <Link href="/terms" className="hover:text-black">
            Terms
          </Link>
          <Link href="/privacy" className="hover:text-black">
            Privacy
          </Link>
          <a href={CONTACT_URL} target="_blank" rel="noreferrer" className="hover:text-black">
            Contact
          </a>
          <a href={APP_STORE_URL} target="_blank" rel="noreferrer" className="hover:text-black">
            Download for free
          </a>
        </nav>
      </div>
    </footer>
  );
}