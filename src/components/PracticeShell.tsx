import Link from 'next/link'
import type { Lang } from '@/types'

interface PracticeShellProps {
  lang: Lang
  children: React.ReactNode
}

export const PROSE_CLASS = `prose prose-zinc max-w-none dark:prose-invert
  prose-headings:font-bold prose-h2:text-xl prose-h3:text-lg
  prose-p:leading-relaxed
  prose-a:text-orange-500 prose-a:no-underline hover:prose-a:underline dark:prose-a:text-orange-400
  prose-code:rounded prose-code:bg-zinc-100 prose-code:px-1.5 prose-code:py-0.5
  prose-code:text-orange-600 prose-code:text-sm
  prose-code:before:content-none prose-code:after:content-none
  dark:prose-code:bg-zinc-800 dark:prose-code:text-orange-300
  prose-pre:whitespace-pre-wrap prose-pre:rounded-xl prose-pre:border prose-pre:border-zinc-200 prose-pre:bg-zinc-50 prose-pre:text-zinc-800
  dark:prose-pre:border-zinc-700 dark:prose-pre:bg-zinc-900 dark:prose-pre:text-zinc-100
  prose-img:rounded-xl prose-img:border prose-img:border-zinc-200 dark:prose-img:border-zinc-700
  [&_pre_code]:whitespace-pre-wrap [&_pre_code]:break-words [&_pre_code]:bg-transparent [&_pre_code]:p-0
  [&_pre_code]:text-zinc-800 dark:[&_pre_code]:text-zinc-100
  prose-blockquote:border-orange-500/50 prose-table:text-sm`

export function PracticeShell({ lang, children }: PracticeShellProps) {
  const ko = lang === 'ko'
  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
          <Link href={`/${lang}`} className="flex items-center gap-2 font-mono text-lg font-bold">
            <span className="text-orange-500 dark:text-orange-400">▸</span>
            <span>CC101</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
            <Link href={`/${lang}/practice`} className="hover:text-zinc-900 dark:hover:text-white">
              {ko ? '실습 코스' : 'Practice'}
            </Link>
            <Link href={`/${lang}`} className="hover:text-zinc-900 dark:hover:text-white">
              {ko ? '가이드' : 'Guide'}
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-10">{children}</main>
    </div>
  )
}
