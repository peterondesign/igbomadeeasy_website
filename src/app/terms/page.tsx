import SiteNav from '../../components/SiteNav';
import SiteFooter from '../../components/SiteFooter';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#efefef] text-[#0b1020]">
      <SiteNav active="blog" />

      <main className="mx-auto max-w-3xl px-4 pb-20 pt-14">
        <h1 className="text-5xl font-extrabold leading-[0.92] tracking-[-0.05em]">Terms of Service</h1>
        <p className="mt-3 text-sm text-[#41506a]">Last updated: June 1, 2026</p>

        <section className="mt-8 space-y-6 rounded-3xl border border-black/10 bg-white p-7">
          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">Using IgboMadeEasy</h2>
            <p className="mt-2 text-sm leading-snug text-[#334155]">
              By using IgboMadeEasy, you agree to use the app responsibly and only for lawful personal learning.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">Accounts and Login</h2>
            <p className="mt-2 text-sm leading-snug text-[#334155]">
              Login is powered by Auth0. You are responsible for keeping your account credentials secure.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">Subscriptions and Payments</h2>
            <p className="mt-2 text-sm leading-snug text-[#334155]">
              Premium access is billed through subscription payments. Fees are shown before payment and may renew based on your chosen billing cycle.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">TTS Accuracy Disclaimer</h2>
            <p className="mt-2 text-sm leading-snug text-[#334155]">
              Some words and phrases are generated using Google TTS. This means spelling, pronunciation, or phrasing may occasionally contain mistakes.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">How to Confirm Correct Usage</h2>
            <p className="mt-2 text-sm leading-snug text-[#334155]">
              For best results, confirm unfamiliar phrases with a native Igbo speaker, compare multiple lesson examples, or message support for review before relying on a phrase in formal settings.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}