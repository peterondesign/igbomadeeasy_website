import Link from 'next/link';
import Image from 'next/image';
import SiteNav from '../../components/SiteNav';
import SiteFooter from '../../components/SiteFooter';
import { blogPosts } from '../../data/blogPosts';

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#181818] text-white">
      <SiteNav active="blog" />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-14">
        <section className="mb-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">IgboMadeEasy Blog</p>
          <h1 className="mt-3 text-5xl font-bold leading-[0.92] tracking-[-0.045em]">Learning insights, tips, and practice guides</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-snug text-white/72">
            Read practical posts that help you build confidence in Igbo through better habits, smarter repetition, and useful everyday phrases.
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="overflow-hidden rounded-3xl border border-white/10 bg-[#202020] shadow-[0_8px_24px_rgba(0,0,0,0.22)]">
              <div className="relative h-48 w-full bg-[#0b1020]">
                <Image src={post.cover} alt={post.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold text-white/55">{new Date(post.date).toLocaleDateString()} · {post.readTime}</p>
                <h2 className="mt-3 text-2xl font-bold leading-[1.02] tracking-[-0.035em]">{post.title}</h2>
                <p className="mt-3 text-sm leading-snug text-white/72">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="mt-5 inline-block text-sm font-semibold text-[#FFDE92] hover:text-white">
                  Read article
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
