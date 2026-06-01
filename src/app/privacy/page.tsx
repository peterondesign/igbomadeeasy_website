import SiteNav from '../../components/SiteNav';
import SiteFooter from '../../components/SiteFooter';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#efefef] text-[#0b1020]">
      <SiteNav active="blog" />

      <main className="mx-auto max-w-3xl px-4 pb-20 pt-14">
        <h1 className="text-5xl font-extrabold leading-[0.92] tracking-[-0.05em]">Privacy Policy</h1>
        <p className="mt-3 text-sm text-[#41506a]">Last updated: June 1, 2026</p>

        <section className="mt-8 space-y-6 rounded-3xl border border-black/10 bg-white p-7">
          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">What We Collect</h2>
            <p className="mt-2 text-sm leading-snug text-[#334155]">
              We only collect: (1) login/account data used for authentication and access, and (2) subscription payment data needed to process Premium billing.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">Auth0 Login</h2>
            <p className="mt-2 text-sm leading-snug text-[#334155]">
              Authentication is handled using Auth0. Your sign-in flow and account access security are managed through Auth0 services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">How Data Is Used</h2>
            <p className="mt-2 text-sm leading-snug text-[#334155]">
              Login data is used to identify your account and let you access your lessons. Payment-related data is used only for subscription setup, renewal, and account status.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">Language Content Notice</h2>
            <p className="mt-2 text-sm leading-snug text-[#334155]">
              Some words and phrases are generated with Google TTS and may include occasional writing or pronunciation errors.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">Safer Confirmation Options</h2>
            <p className="mt-2 text-sm leading-snug text-[#334155]">
              If a phrase seems unclear, please confirm with a native Igbo speaker, compare multiple examples in the app, or contact support for correction and confirmation.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}