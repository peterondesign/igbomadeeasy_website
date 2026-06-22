import SiteNav from '../../components/SiteNav';
import SiteFooter from '../../components/SiteFooter';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#181818] text-white">
      <SiteNav active="blog" />

      <main className="mx-auto max-w-3xl px-4 pb-20 pt-14">
        <h1 className="text-5xl font-extrabold leading-[0.92] tracking-[-0.05em]">Privacy Policy</h1>
        <p className="mt-3 text-sm text-white/55">Last updated: June 22, 2026</p>

        <section className="mt-8 space-y-6 rounded-3xl border border-white/10 bg-[#202020] p-7">
          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">What We Collect</h2>
            <p className="mt-2 text-sm leading-snug text-white/72">
              We collect the following app usage data: lessons completed, progress data, and streaks. We also use Microsoft Clarity to understand how people use the site and app so we can improve the experience.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">How We Use It</h2>
            <p className="mt-2 text-sm leading-snug text-white/72">
              We use this data to show your learning progress, keep track of streaks, improve lesson flow, and understand how the product is used. Microsoft Clarity helps us see aggregate usage patterns and improve the website.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">Apple Subscriptions</h2>
            <p className="mt-2 text-sm leading-snug text-white/72">
              If you subscribe to Premium, Apple processes the payment and subscription through the App Store. Apple may collect payment and billing information needed to complete the purchase and manage your subscription.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">Data Sharing</h2>
            <p className="mt-2 text-sm leading-snug text-white/72">
              We do not sell your app usage data. We may share limited data with service providers that help us run analytics, improve the app, or process Apple subscriptions, as needed to operate the product.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-[0.95] tracking-[-0.04em]">Contact</h2>
            <p className="mt-2 text-sm leading-snug text-white/72">
              If you have a privacy question, please use the contact link in the site navigation.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}