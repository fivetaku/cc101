import Link from 'next/link'
import { HeroFrame } from './Hero'

interface PageHeroProps {
  badge: string
  title: React.ReactNode
  introLines: string[]
  /** 카드 묶음(실습 레벨 등). 없으면 생략 */
  cards?: { num: string; title: string; desc?: string; items?: string[]; href?: string }[]
  actions?: { href: string; label: string; primary?: boolean; download?: boolean }[]
}

/** 고급 확장·실습 페이지 머리. 메인 Hero와 같은 카드 모양에서 움직이는 배경만 뺐다(tes-guide CourseHero와 같은 틀). */
export function PageHero({ badge, title, introLines, cards = [], actions = [] }: PageHeroProps) {
  return (
    <HeroFrame>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm text-orange-500 dark:text-orange-400">
          <span className="font-mono">▸</span>
          <span>{badge}</span>
        </div>

        <h1 className="mb-6 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">{title}</h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-500 sm:text-xl dark:text-zinc-400">
          {introLines.map((line, i) => (
            <span key={i}>
              {line}
              {i < introLines.length - 1 && <br />}
            </span>
          ))}
        </p>

        {cards.length > 0 && (
          <ol className={`mx-auto mb-10 grid max-w-4xl gap-3 text-left sm:grid-cols-2 ${cards.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {cards.map((c) => {
              const body = (
                <>
                  <div className="mb-2 flex items-center gap-2">
                    <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-orange-500 px-1.5 font-mono text-xs font-bold text-white">
                      {c.num}
                    </span>
                    <span className="font-semibold text-zinc-900 dark:text-white">{c.title}</span>
                  </div>
                  {c.desc && <p className="break-keep text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{c.desc}</p>}
                  {c.items && (
                    <ul className="space-y-1 text-sm leading-snug text-zinc-500 dark:text-zinc-400">
                      {c.items.map((it) => <li key={it} className="break-keep">{it}</li>)}
                    </ul>
                  )}
                </>
              )
              return (
                <li key={c.num} className="rounded-xl border border-zinc-200 bg-zinc-50/90 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80">
                  {c.href ? (
                    <a href={c.href} className="block h-full rounded-xl p-4 transition-colors hover:border-orange-400 hover:bg-orange-500/5">{body}</a>
                  ) : (
                    <div className="p-4">{body}</div>
                  )}
                </li>
              )
            })}
          </ol>
        )}

        {actions.length > 0 && (
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            {actions.map((a) =>
              a.primary ? (
                <a
                  key={a.href}
                  href={a.href}
                  download={a.download || undefined}
                  className="w-72 whitespace-nowrap rounded-lg border border-orange-500 bg-orange-500 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-orange-400"
                >
                  {a.label}
                </a>
              ) : (
                <Link
                  key={a.href}
                  href={a.href}
                  className="w-72 whitespace-nowrap rounded-lg border border-zinc-300 px-6 py-3 text-center text-sm font-semibold text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-white"
                >
                  {a.label}
                </Link>
              )
            )}
          </div>
        )}
    </HeroFrame>
  )
}
