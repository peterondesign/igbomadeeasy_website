import SiteNav from '../../components/SiteNav';
import SiteFooter from '../../components/SiteFooter';

const APP_STORE_URL = 'https://apps.apple.com/us/app/igbo-made-easy/id6773379343';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#efefef] text-[#0b1020]">
      <SiteNav active="pricing" />

      <main className="mx-auto max-w-5xl px-4 pb-24 pt-14">
        <section className="text-center">
          <h1 className="text-6xl font-extrabold leading-[0.9] tracking-[-0.055em] sm:text-7xl">Simple, transparent pricing</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-snug text-[#41506a]">
            Choose the plan that fits your pace. Start free, then upgrade when you are ready for full access.
          </p>
        </section>

        <section className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-black/10 bg-white p-8">
            <p className="text-sm font-semibold text-[#344054]">Free</p>
            <p className="mt-1 text-xs text-[#6b7280]">For getting started</p>

            <div className="mt-4 flex items-end gap-1">
              <span className="text-6xl font-bold leading-none tracking-[-0.05em]">$0</span>
              <span className="mb-2 text-sm text-[#64748b]">forever</span>
            </div>

            <ul className="mt-8 space-y-3 text-sm text-[#334155]">
              <li>✓ Five interactive lessons</li>
              <li>✓ Offline access to lessons</li>
            </ul>

            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-block w-full rounded-xl bg-[#f1f5f9] px-4 py-3 text-center text-sm font-semibold text-[#0f172a]"
            >
              Start for free
            </a>
          </article>

          <article className="rounded-3xl border border-[#c7d2fe] bg-white p-8 shadow-[0_12px_32px_rgba(99,102,241,0.14)]">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#4f46e5]">Premium</p>
              <span className="rounded-full bg-[#eef2ff] px-3 py-1 text-xs font-semibold text-[#4f46e5]">Save 17%</span>
            </div>
            <p className="mt-1 text-xs text-[#64748b]">Everything you need to master it</p>

            <div className="mt-4 flex items-end gap-2">
              <span className="text-6xl font-bold leading-none tracking-[-0.05em]">$7.99</span>
              <span className="mb-2 text-sm text-[#64748b]">per month</span>
            </div>
            <p className="mt-2 text-xs text-[#64748b]">or $79.99 billed yearly</p>

            <ul className="mt-8 space-y-3 text-sm text-[#334155]">
              <li>✓ All 30+ interactive lessons</li>
              <li>✓ Daily practice reminders</li>
              <li>✓ Streak tracking</li>
            </ul>

            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-block w-full rounded-xl bg-[#0b1230] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Upgrade to premium
            </a>
          </article>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
