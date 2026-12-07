import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getSectionMetas } from '@/lib/content'
import { getPracticeConfig, getPracticeMarkdown, getPracticeNav, levelLabel, shortTitle } from '@/lib/practice'
import { PageClient } from '@/components/PageClient'
import { SectionBlock } from '@/components/SectionBlock'
import type { Lang } from '@/types'

export const dynamicParams = false

export function generateStaticParams() {
  const ids = getPracticeConfig().practices.map((p) => p.id)
  return ['ko', 'en'].flatMap((lang) => ids.map((id) => ({ lang, id })))
}

interface PageProps {
  params: Promise<{ lang: string; id: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, id } = await params
  const p = getPracticeConfig().practices.find((x) => x.id === id)
  if (!p) return {}
  const ko = lang === 'ko'
  return { title: `${ko ? '실습' : 'Practice'} ${p.order}. ${ko ? p.title_ko : p.title_en} — CC101`, description: ko ? p.description_ko : p.description_en, openGraph: { images: [{ url: 'https://cc101.axwith.com/og-practice.png' }] }, twitter: { card: 'summary_large_image', images: ['https://cc101.axwith.com/og-practice.png'] } }
}

export default async function PracticeDetail({ params }: PageProps) {
  const { lang: langParam, id } = await params
  if (langParam !== 'ko' && langParam !== 'en') notFound()
  const lang = langParam as Lang
  const ko = lang === 'ko'
  const { practices } = getPracticeConfig()
  const idx = practices.findIndex((p) => p.id === id)
  if (idx < 0) notFound()
  const p = practices[idx]
  const prev = practices[idx - 1]
  const next = practices[idx + 1]
  const label = (x: typeof p) => `${x.order}. ${shortTitle(ko ? x.title_ko : x.title_en)}`
  const card = 'rounded-lg border border-zinc-200 p-4 transition-colors hover:border-orange-400 dark:border-zinc-800'

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <PageClient lang={lang} sections={getSectionMetas()} practice={getPracticeNav(lang)}>
        <div className="pt-14 lg:pt-10" />
        <SectionBlock
          id={p.id}
          order={100 + p.order}
          num={String(p.order).padStart(2, '0')}
          tier="core"
          title={ko ? p.title_ko : p.title_en}
          description={`${levelLabel(p.level, lang)} · ${ko ? `약 ${p.minutes}분` : `~${p.minutes} min`} — ${ko ? p.description_ko : p.description_en}`}
          lang={lang}
          wrapCode
        >
          <MDXRemote source={getPracticeMarkdown(p, lang)} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        </SectionBlock>

        <nav className="mb-10 grid gap-3 border-t border-zinc-200 pt-6 text-sm sm:grid-cols-2 dark:border-zinc-800">
          {prev ? (
            <a href={`/${lang}/practice/${prev.id}`} className={card}>
              <span className="block text-xs text-zinc-400">{ko ? '← 이전 실습' : '← Previous'}</span>
              <span className="font-semibold">{label(prev)}</span>
            </a>
          ) : (
            <a href={`/${lang}/practice`} className={card}>
              <span className="block text-xs text-zinc-400">←</span>
              <span className="font-semibold">{ko ? '시작 준비' : 'Getting ready'}</span>
            </a>
          )}
          {next ? (
            <a href={`/${lang}/practice/${next.id}`} className={`${card} text-right`}>
              <span className="block text-xs text-zinc-400">{ko ? '다음 실습 →' : 'Next →'}</span>
              <span className="font-semibold">{label(next)}</span>
            </a>
          ) : (
            <a href={`/${lang}`} className={`${card} text-right`}>
              <span className="block text-xs text-zinc-400">{ko ? '다 마쳤다면 →' : 'All done →'}</span>
              <span className="font-semibold">{ko ? '가이드로 돌아가기' : 'Back to the guide'}</span>
            </a>
          )}
        </nav>
      </PageClient>
    </Suspense>
  )
}
