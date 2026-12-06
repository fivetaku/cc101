import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getSectionMetas, getSectionMarkdown, getSectionById } from '@/lib/content'
import { PageClient } from '@/components/PageClient'
import { SectionBlock } from '@/components/SectionBlock'
import type { Lang } from '@/types'

export const dynamicParams = false

export function generateStaticParams() {
  const ids = getSectionMetas().map((s) => s.id)
  return ['ko', 'en'].flatMap((lang) => ids.map((id) => ({ lang, id })))
}

interface PageProps {
  params: Promise<{ lang: string; id: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, id } = await params
  const meta = getSectionById(id)
  if (!meta) return {}
  const ko = lang === 'ko'
  const title = `${String(meta.order).padStart(2, '0')}. ${ko ? meta.title_ko : meta.title_en} — CC101`
  const description = ko ? meta.description_ko : meta.description_en
  return { title, description, openGraph: { title, description, images: [{ url: 'https://cc101.axwith.com/og.png' }] } }
}

export default async function GuidePage({ params }: PageProps) {
  const { lang: langParam, id } = await params
  if (langParam !== 'ko' && langParam !== 'en') notFound()
  const lang = langParam as Lang
  const ko = lang === 'ko'
  const sections = getSectionMetas()
  const idx = sections.findIndex((s) => s.id === id)
  if (idx < 0) notFound()
  const meta = sections[idx]
  const prev = sections[idx - 1]
  const next = sections[idx + 1]
  const label = (s: typeof meta) => `${String(s.order).padStart(2, '0')}. ${ko ? s.title_ko : s.title_en}`

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <PageClient lang={lang} sections={sections} currentId={meta.id}>
        <SectionBlock
          id={meta.id}
          order={meta.order}
          tier={meta.tier}
          title={ko ? meta.title_ko : meta.title_en}
          description={ko ? meta.description_ko : meta.description_en}
          badge={ko ? meta.badge : (meta.badge_en ?? meta.badge)}
          lang={lang}
        >
          <MDXRemote source={getSectionMarkdown(meta, lang)} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        </SectionBlock>

        <nav className="mt-10 grid gap-3 border-t border-zinc-200 pt-6 text-sm sm:grid-cols-2 dark:border-zinc-800">
          {prev ? (
            <Link href={`/${lang}/guide/${prev.id}`} className="rounded-lg border border-zinc-200 p-4 transition-colors hover:border-orange-400 dark:border-zinc-800">
              <span className="block text-xs text-zinc-400">{ko ? '← 이전' : '← Previous'}</span>
              <span className="font-semibold">{label(prev)}</span>
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/${lang}/guide/${next.id}`} className="rounded-lg border border-zinc-200 p-4 text-right transition-colors hover:border-orange-400 dark:border-zinc-800">
              <span className="block text-xs text-zinc-400">{ko ? '다음 →' : 'Next →'}</span>
              <span className="font-semibold">{label(next)}</span>
            </Link>
          ) : (
            <Link href={`/${lang}/practice`} className="rounded-lg border border-orange-500 p-4 text-right transition-colors hover:bg-orange-500/10">
              <span className="block text-xs text-zinc-400">{ko ? '다 읽었다면 →' : 'Done reading →'}</span>
              <span className="font-semibold text-orange-500">{ko ? '실습 코스로 직접 해 보기' : 'Try the practice courses'}</span>
            </Link>
          )}
        </nav>
      </PageClient>
    </Suspense>
  )
}
