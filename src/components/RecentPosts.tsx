import Link from 'next/link';
import Image from 'next/image';
import { blogPosts } from '../data/blogPosts';

export default function RecentPosts() {
  return (
    <section className="mx-auto mt-24 max-w-6xl px-4 pb-24">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1f2f57]/60">Blog</p>
          <h2 className="mt-2 text-3xl font-bold leading-[1] tracking-[-0.04em] text-[#0f172a]">Recent posts</h2>
        </div>
        <Link href="/blog" className="text-sm font-semibold text-[#1f2f57] hover:text-black">
          View all posts
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.slug} className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_6px_24px_rgba(16,24,40,0.08)]">
            <div className="relative h-44 w-full bg-[#0b1020]">
              <Image src={post.cover} alt={post.title} fill className="object-cover" />
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold text-[#1f2f57]/60">{new Date(post.date).toLocaleDateString()} · {post.readTime}</p>
              <h3 className="mt-2 text-xl font-bold leading-[1.05] tracking-[-0.03em] text-[#0f172a]">{post.title}</h3>
              <p className="mt-3 text-sm leading-snug text-[#334155]">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="mt-4 inline-block text-sm font-semibold text-[#1f2f57] hover:text-black">
                Read article
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
