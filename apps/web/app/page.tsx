import Link from "next/link"

const MENU = [
  { href: "/hall-of-fame", title: "Hall of Fame", sub: "명예의 전당" },
  { href: "/head-to-head", title: "Head-to-Head", sub: "상대 전적" },
  { href: "/ratings", title: "Ratings", sub: "레이팅" },
  { href: "/tournaments", title: "Tournaments", sub: "대회 결과" },
]

export default function Page() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-6 py-12 text-white">
      <header className="text-center">
        <h1 className="font-playfair text-5xl font-bold tracking-wider sm:text-6xl md:text-7xl">
          ChessClub
        </h1>
        <p className="mt-3 font-notoSerif text-sm tracking-wide text-[#888] [word-spacing:0.4em] sm:text-lg">
          서울대 중앙동아리 체스클럽
        </p>
        <div aria-hidden="true" className="mx-auto mt-8 h-px w-12 bg-[#ddd]/30" />
      </header>

      <nav className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4">
        {MENU.map(({ href, title, sub }) => (
          <Link
            key={href}
            href={href}
            className="
              group flex items-center justify-between gap-4 
              rounded-2xl border border-[#ddd]/20 px-6 py-5 
              font-notoSerif 
              transition duration-200 hover:border-[#ddd]/70 motion-safe:hover:-translate-y-0.5
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white
              sm:py-7
            "
          >
            <div>
              <h2 className="text-lg sm:text-xl">{title}</h2>
              <p className="mt-1 text-sm text-[#888]">{sub}</p>
            </div>
            <span
              aria-hidden="true"
              className="text-[#888] transition group-hover:translate-x-1 group-hover:text-white"
            >
              →
            </span>
          </Link>
        ))}
      </nav>
    </main>
  )
}