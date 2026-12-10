import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getAllPosts, getPost, formatDate } from '@/lib/posts'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://saadkamal.vercel.app'

const focus =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]'

// Body typography, tuned to the site: Fraunces headings, blue links, dark code blocks
const proseCls = [
  'prose prose-zinc max-w-none',
  'prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-zinc-950',
  'prose-h2:text-[28px] prose-h2:leading-[1.2] prose-h2:mt-14 prose-h2:mb-4',
  'prose-h3:text-[22px] prose-h3:mt-10 prose-h3:mb-3',
  'prose-p:text-[17px] prose-p:leading-[1.8] prose-p:text-zinc-700',
  'prose-li:text-[17px] prose-li:leading-[1.8] prose-li:text-zinc-700',
  'prose-a:text-[#3B82F6] prose-a:font-medium prose-a:underline-offset-4',
  'prose-strong:text-zinc-950',
  'prose-blockquote:border-l-2 prose-blockquote:border-l-[#3B82F6] prose-blockquote:font-display prose-blockquote:not-italic prose-blockquote:font-medium prose-blockquote:text-zinc-950',
  '[&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none',
  'prose-code:bg-zinc-100 prose-code:text-zinc-900 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-[0.88em] prose-code:font-medium',
  'prose-code:before:content-none prose-code:after:content-none',
  'prose-pre:bg-zinc-950 prose-pre:text-white/90 prose-pre:rounded-lg prose-pre:text-[14px] prose-pre:leading-[1.7]',
  '[&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-inherit [&_pre_code]:font-normal',
  'prose-img:rounded-lg',
  'prose-hr:border-zinc-200',
].join(' ')

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  const { meta } = post
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: 'article',
      title: meta.title,
      description: meta.description,
      url: `${SITE_URL}/blog/${slug}`,
      publishedTime: meta.date,
      authors: ['Saad Kamal Shaikh'],
      tags: meta.tags,
    },
    twitter: { card: 'summary_large_image', title: meta.title, description: meta.description },
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const { meta, content } = post

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    author: { '@type': 'Person', name: 'Saad Kamal Shaikh', url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <main className="px-5 sm:px-8 lg:px-14 pt-28 pb-20 md:pt-36 md:pb-28">
        <article className="max-w-[720px] mx-auto">
          <Link
            href="/blog"
            className={`inline-flex items-center gap-1.5 text-[14px] no-underline text-zinc-500 hover:text-zinc-950 mb-10 ${focus}`}
          >
            <ArrowLeft size={14} strokeWidth={2.2} /> All posts
          </Link>

          <header className="mb-12 pb-10 border-b border-zinc-200">
            <h1
              className="font-display font-extrabold leading-[1.05] tracking-[-0.02em] mb-5"
              style={{ fontSize: 'clamp(34px, 5.5vw, 58px)' }}
            >
              {meta.title}
            </h1>
            {meta.description && (
              <p className="text-[18px] leading-[1.65] text-zinc-600 mb-6 max-w-[56ch]">
                {meta.description}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-zinc-500">
              <time dateTime={meta.date}>{formatDate(meta.date)}</time>
              <span>{meta.readingTime} min read</span>
              {meta.tags.length > 0 && <span>{meta.tags.join(', ')}</span>}
            </div>
          </header>

          <div className={proseCls}>
            <MDXRemote source={content} />
          </div>
        </article>
      </main>

      <section className="px-5 sm:px-8 lg:px-14 py-20 lg:py-24 bg-zinc-950 text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[minmax(0,1fr)_auto] gap-8 items-end">
          <div>
            <h2
              className="font-display font-bold tracking-tight leading-[1.05] mb-4"
              style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
            >
              Have a project in mind?
            </h2>
            <p className="text-[16px] leading-[1.7] text-white/60 max-w-[44ch]">
              Tell me what you need and I will tell you honestly how long it takes.
            </p>
          </div>
          <Link
            href="/#contact"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg text-[14px] font-semibold no-underline bg-[#3B82F6] text-white hover:brightness-110 ${focus}`}
          >
            Get in touch <ArrowRight size={14} strokeWidth={2.2} />
          </Link>
        </div>
      </section>
    </>
  )
}