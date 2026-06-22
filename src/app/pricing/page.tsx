import SiteNav from '../../components/SiteNav';
import SiteFooter from '../../components/SiteFooter';

const APP_STORE_URL = 'https://apps.apple.com/us/app/igbo-made-easy/id6773379343';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#181818] text-white">
      <SiteNav active="pricing" />

      <main className="mx-auto max-w-5xl px-4 pb-24 pt-14">
        <section className="text-center">
          <h1 className="text-6xl font-extrabold leading-[0.9] tracking-[-0.055em] sm:text-7xl">Simple, transparent pricing</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-snug text-white/72">
            Choose the plan that fits your pace. Start free, then upgrade when you are ready for full access.
          </p>
        </section>

        <section className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-white/10 bg-[#202020] p-8">
            <p className="text-sm font-semibold text-white">Free</p>
            <p className="mt-1 text-xs text-white/55">For getting started</p>

            <div className="mt-4 flex items-end gap-1">
              <span className="text-6xl font-bold leading-none tracking-[-0.05em]">$0</span>
              <span className="mb-2 text-sm text-white/55">forever</span>
            </div>

            <ul className="mt-8 space-y-3 text-sm text-white/72">
              <li>✓ Five interactive lessons</li>
              <li>✓ Offline access to lessons</li>
            </ul>

            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-block w-full rounded-xl bg-white/10 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/15"
            >
              Start for free
            </a>
          </article>

          <article className="rounded-3xl border border-[#ffde92]/25 bg-[#202020] p-8 shadow-[0_12px_32px_rgba(0,0,0,0.24)]">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#FFDE92]">Premium</p>
              <span className="rounded-full bg-[#ffde92]/12 px-3 py-1 text-xs font-semibold text-[#ffde92]">Save 17%</span>
            </div>
            <p className="mt-1 text-xs text-white/55">Everything you need to master it</p>

            <div className="mt-4 flex items-end gap-2">
              <span className="text-6xl font-bold leading-none tracking-[-0.05em]">$7.99</span>
              <span className="mb-2 text-sm text-white/55">per month</span>
            </div>
            <p className="mt-2 text-xs text-white/55">or $79.99 billed yearly</p>

            <ul className="mt-8 space-y-3 text-sm text-white/72">
              <li>✓ All 30+ interactive lessons</li>
              <li>✓ Daily practice reminders</li>
              <li>✓ Streak tracking</li>
            </ul>

            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-block w-full rounded-xl bg-[#ffde92] px-4 py-3 text-center text-sm font-semibold text-[#111111] transition hover:bg-white"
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
