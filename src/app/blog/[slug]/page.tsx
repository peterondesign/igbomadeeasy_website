import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import SiteNav from '../../../components/SiteNav';
import SiteFooter from '../../../components/SiteFooter';
import { blogPosts } from '../../../data/blogPosts';

type BlogDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  const post = blogPosts.find((entry) => entry.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#f2f2f3] text-[#0f172a]">
      <SiteNav active="blog" />

      <main className="mx-auto max-w-3xl px-4 pb-24 pt-12">
        <Link href="/blog" className="text-sm font-semibold text-[#1f2f57] hover:text-black">
          ← Back to blog
        </Link>

        <p className="mt-6 text-xs font-semibold text-[#1f2f57]/60">{new Date(post.date).toLocaleDateString()} · {post.readTime}</p>
        <h1 className="mt-3 text-5xl font-bold leading-[0.92] tracking-[-0.045em]">{post.title}</h1>
        <p className="mt-5 text-base leading-snug text-[#334155]">{post.excerpt}</p>

        <div className="relative mt-10 h-72 w-full overflow-hidden rounded-3xl border border-black/10 bg-[#0b1020]">
          <Image src={post.cover} alt={post.title} fill className="object-cover" />
        </div>

        <article className="mt-10 space-y-5">
          {post.content.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-snug text-[#1e293b]">
              {paragraph}
            </p>
          ))}
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
