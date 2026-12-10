'use client'

import Link from 'next/link'
import { useState } from 'react'

const LINKS = [
  { label: 'projects', href: '/#projects' },
  { label: 'services', href: '/#services' },
  { label: 'about', href: '/#about' },
  { label: 'blog', href: '/blog' },
  { label: 'contact', href: '/#contact' },
]

const focus =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]'

export default function BlogNav() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-5 sm:px-8 lg:px-14 py-4 bg-white/90 backdrop-blur border-b border-zinc-100">
        <Link href="/" className={`font-display font-bold text-[20px] no-underline text-zinc-950 ${focus}`}>
          Saad Kamal<span className="text-[#3B82F6]">.</span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 m-0 p-0 list-none text-[14px]">
          {LINKS.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                aria-current={l.label === 'blog' ? 'page' : undefined}
                className={`capitalize no-underline hover:text-zinc-950 ${
                  l.label === 'blog' ? 'text-zinc-950 font-semibold' : 'text-zinc-500'
                } ${focus}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/#contact"
          className={`hidden md:inline-block text-[14px] font-semibold px-5 py-2.5 rounded-lg no-underline bg-[#3B82F6] text-white hover:brightness-110 ${focus}`}
        >
          Hire me
        </Link>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className={`md:hidden text-[14px] font-medium px-4 py-2 rounded-lg border border-zinc-200 bg-white ${focus}`}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <div className="fixed top-[65px] inset-x-0 z-40 md:hidden bg-white border-b border-zinc-100 px-5 py-3 flex flex-col">
          {LINKS.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="capitalize no-underline text-zinc-800 py-3 border-b border-zinc-100 last:border-0"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </>
  )
}