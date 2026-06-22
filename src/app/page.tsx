import Link from 'next/link';
import Image from 'next/image';
import SiteNav from '../components/SiteNav';
import RecentPosts from '../components/RecentPosts';
import SiteFooter from '../components/SiteFooter';

const APP_STORE_URL = 'https://apps.apple.com/us/app/igbo-made-easy/id6773379343';

const featureCards = [
  {
    title: 'Every lesson starts with a conversation',
    subtitle: 'Connect with Igbo language through everyday conversations.',
    image: '/images/feature-conversation.svg'
  },
  {
    title: 'Find your voice in Igbo',
    subtitle: 'Listen and speak from your first lesson.',
    image: '/images/feature-voice.svg'
  },
  {
    title: '30+ lessons',
    subtitle: 'With new lessons added each month.',
    image: '/images/feature-lessons.svg'
  },
  {
    title: 'Available offline',
    subtitle: 'Continue learning even without an internet connection.',
    image: '/images/feature-offline.svg'
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#181818] text-white">
      <SiteNav active="home" />

      <main>
        <section className="relative mx-auto max-w-4xl px-4 pb-20 pt-12 text-center">
          <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-[#ffde92]/40 blur-[140px]" />

          <h1 className="relative text-6xl font-extrabold leading-[0.9] tracking-[-0.055em] sm:text-7xl">
            Speak Igbo
            <br />
            confidently from
            <br />
            day one.
          </h1>

          <div className="relative mx-auto mt-8 flex w-full max-w-md justify-center">
            <Image
              src="/images/hero.png"
              alt="IgboMadeEasy app interface"
              width={420}
              height={560}
              className="h-auto w-[78%] max-w-sm"
              priority
            />
          </div>

          <h2 className="mx-auto mt-8 max-w-2xl text-4xl font-bold leading-[0.92] tracking-[-0.045em] sm:text-5xl">
            Learn Igbo through connection,
            <br />
            not memorization.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-snug text-white/72">
            Practice real phrases and repeat them until they feel natural. Speak useful phrases from your first lesson.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-4">
          <div className="rounded-[2rem] border border-white/10 bg-[#202020] p-8 text-white shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-10">
            <div className="mb-8 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
              <h3 className="max-w-xl text-5xl font-bold leading-[0.92] tracking-[-0.045em]">
                Daily reminders to repeat meaningful phrases until they become part of you.
              </h3>
              <div className="w-full max-w-[320px] md:text-right">
                <p className="mb-3 text-xs leading-snug text-white/65">
                  “Last week I surprised my mum by greeting her in Igbo and holding a short conversation. With this app, learning Igbo feels so natural.”
                </p>
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block rounded-full border border-white/30 px-5 py-2 text-sm font-semibold text-white hover:border-white"
                >
                  Download now
                </a>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {featureCards.map((card) => (
                <article key={card.title} className="overflow-hidden rounded-3xl border border-white/10 bg-[#262626]">
                  <div className="relative h-52 w-full">
                    <Image src={card.image} alt={card.title} fill className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h4 className="text-xl font-semibold leading-[1] tracking-[-0.028em]">{card.title}</h4>
                    <p className="mt-2 text-sm leading-snug text-white/70">{card.subtitle}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto mt-24 max-w-5xl px-4">
          <div className="text-center">
            <h3 className="text-5xl font-bold leading-[0.9] tracking-[-0.05em]">Simple, transparent pricing</h3>
            <p className="mt-3 text-base leading-snug text-white/72">Unlock full access and elevate your learning experience.</p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl border border-white/10 bg-[#202020] p-7">
              <p className="text-sm font-semibold text-white">Free</p>
              <p className="mt-1 text-xs text-white/55">For getting started</p>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-5xl font-bold leading-none tracking-[-0.04em]">$0</span>
                <span className="mb-1 text-sm text-white/55">forever</span>
              </div>

              <ul className="mt-8 space-y-3 text-sm text-white/72">
                <li>✓ Five interactive lessons</li>
                <li>✓ Offline access to lessons</li>
              </ul>

              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-block w-full rounded-xl bg-white/10 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Start for free
              </a>
            </article>

            <article className="rounded-3xl border border-[#ffde92]/25 bg-[#202020] p-7 shadow-[0_12px_32px_rgba(0,0,0,0.24)]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#FFDE92]">Premium</p>
                <span className="rounded-full bg-[#ffde92]/12 px-3 py-1 text-xs font-semibold text-[#ffde92]">Save 17%</span>
              </div>
              <p className="mt-1 text-xs text-white/55">Everything you need to master it</p>

              <div className="mt-4 flex items-end gap-2">
                <span className="text-5xl font-bold leading-none tracking-[-0.04em]">$7.99</span>
                <span className="mb-1 text-sm text-white/55">per month</span>
              </div>
              <p className="mt-2 text-xs text-white/55">or $79.99 billed yearly</p>

              <ul className="mt-8 space-y-3 text-sm text-white/72">
                <li>✓ All 30+ interactive lessons</li>
                <li>✓ Daily practice reminders</li>
                <li>✓ Streak tracking</li>
              </ul>

              <Link href="/pricing" className="mt-8 inline-block w-full rounded-xl bg-[#ffde92] px-4 py-3 text-center text-sm font-semibold text-[#111111] transition hover:bg-white">
                Upgrade to premium
              </Link>
            </article>
          </div>
        </section>

        <RecentPosts />
      </main>

      <SiteFooter />
    </div>
  );
}
