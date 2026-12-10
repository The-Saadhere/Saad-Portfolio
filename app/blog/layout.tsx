import BlogNav from '@/components/blog-nav'

const EMAIL = 'saadkamaldev@gmail.com'
const GITHUB = 'https://github.com/The-Saadhere'
const LINKEDIN = 'https://www.linkedin.com/in/the-saadhere'

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700;9..144,800&family=Instrument+Sans:wght@400;500;600&display=swap');
        html { scroll-behavior: smooth; }
        body { margin: 0; background: #fff; }
        .font-display { font-family: 'Fraunces', serif; }
        .font-body { font-family: 'Instrument Sans', sans-serif; }
      `}</style>

      <div className="font-body bg-white text-zinc-950 overflow-x-hidden min-h-screen flex flex-col">
        <BlogNav />

        <div className="flex-1">{children}</div>

        <footer className="bg-zinc-950 border-t border-white/10 px-5 sm:px-8 lg:px-14 py-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-white/45">
            <span>Saad Kamal</span>
            <span className="flex gap-5">
              <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white no-underline">GitHub</a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white no-underline">LinkedIn</a>
              <a href={`mailto:${EMAIL}`} className="text-white/60 hover:text-white no-underline">Email</a>
            </span>
          </div>
        </footer>
      </div>
    </>
  )
}