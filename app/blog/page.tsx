import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getAllPosts, formatDate } from '@/lib/posts'

export const metadata = {
  title: 'Blog',
  description:
    'Write-ups on building online stores, web apps and SaaS products with Next.js, TypeScript and MongoDB.',
  alternates: { canonical: '/blog' },
}

const focus =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]'

export default function BlogIndex() {
  const posts = getAllPosts()

  return (
    <main className="px-5 sm:px-8 lg:px-14 pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="max-w-6xl mx-auto">
        <h1
          className="font-display font-extrabold leading-[0.98] tracking-[-0.025em] mb-5"
          style={{ fontSize: 'clamp(48px, 8vw, 96px)' }}
        >
          Blog
        </h1>
        <p className="text-[17px] leading-[1.7] text-zinc-600 max-w-[520px] mb-14 md:mb-20">
          What I build and what broke along the way: online stores, SaaS tools, and the
          parts nobody sees, like auth and validation.
        </p>

        {posts.length === 0 ? (
          <p className="border-t border-zinc-200 pt-10 text-[16px] text-zinc-500">
            No posts yet. The first one is on its way.
          </p>
        ) : (
          <div className="flex flex-col">
            {posts.map((p, i) => (
              <article key={p.slug} className="border-t border-zinc-200">
                <Link
                  href={`/blog/${p.slug}`}
                  className={`group grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] gap-3 md:gap-10 py-10 no-underline text-inherit ${focus}`}
                >
                  <div className="text-[13px] text-zinc-400">
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                    <span className="block mt-1">{p.readingTime} min read</span>
                  </div>

                  <div>
                    <h2
                      className={`font-display font-bold tracking-tight mb-3 underline-offset-4 decoration-[#3B82F6] decoration-2 group-hover:underline ${
                        i === 0 ? 'text-[32px] leading-[1.15]' : 'text-[24px] leading-[1.2]'
                      }`}
                    >
                      {p.title}
                    </h2>
                    <p className="text-[15px] leading-[1.7] text-zinc-600 mb-4 max-w-[56ch]">
                      {p.description}
                    </p>
                    {p.tags.length > 0 && (
                      <p className="text-[13px] text-zinc-500 mb-5">{p.tags.join(', ')}</p>
                    )}
                    <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#3B82F6]">
                      Read post <ArrowRight size={14} strokeWidth={2.2} />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}