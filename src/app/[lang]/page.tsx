import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getSectionMetas } from '@/lib/content'
import { PageClient } from '@/components/PageClient'
import { HashRedirect } from '@/components/HashRedirect'
import type { Lang } from '@/types'

const SUPPORTED_LANGS = ['ko', 'en'] as const

export const dynamicParams = false

export function generateStaticParams() {
  return [{ lang: 'ko' }, { lang: 'en' }]
}

interface PageProps {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: langParam } = await params
  const lang = langParam as (typeof SUPPORTED_LANGS)[number]

  if (lang === 'en') {
    return {
      title: 'CC101 — Claude Code Beginner Guide',
      description:
        'The easiest guide to get started with Claude Code — from installation to CLAUDE.md, MCP, Skills, and Hooks',
      openGraph: {
        title: 'CC101 — Claude Code Beginner Guide',
        description:
          'The easiest guide to get started with Claude Code — from installation to CLAUDE.md, MCP, Skills, and Hooks',
        images: [{ url: 'https://cc101.axwith.com/og.png' }],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'CC101 — Claude Code Beginner Guide',
        description:
          'The easiest guide to get started with Claude Code — from installation to CLAUDE.md, MCP, Skills, and Hooks',
        images: ['https://cc101.axwith.com/og.png'],
      },
    }
  }

  return {
    title: 'CC101 — Claude Code 한국어 입문 가이드',
    description:
      'Claude Code 설치부터 CLAUDE.md, MCP, Skills, Hooks까지 — 공식 문서 기반으로 쉽게 정리한 한국어 입문 가이드',
    openGraph: {
      title: 'CC101 — Claude Code 한국어 입문 가이드',
      description:
        'Claude Code 설치부터 CLAUDE.md, MCP, Skills, Hooks까지 — 공식 문서 기반으로 쉽게 정리한 한국어 입문 가이드',
      images: [{ url: 'https://cc101.axwith.com/og.png' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'CC101 — Claude Code 한국어 입문 가이드',
      description:
        'Claude Code 설치부터 CLAUDE.md, MCP, Skills, Hooks까지 — 공식 문서 기반으로 쉽게 정리한 한국어 입문 가이드',
      images: ['https://cc101.axwith.com/og.png'],
    },
  }
}

export default async function Page({ params }: PageProps) {
  const { lang: langParam } = await params

  if (!SUPPORTED_LANGS.includes(langParam as (typeof SUPPORTED_LANGS)[number])) {
    notFound()
  }

  const lang = langParam as Lang

  const sections = getSectionMetas()
  const ko = lang === 'ko'
  const groups = [
    { tier: 'core', label: ko ? '기초 필수' : 'Core Essentials' },
    { tier: 'advanced', label: ko ? '고급 확장' : 'Advanced' },
  ] as const

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <HashRedirect lang={lang} ids={sections.map((s) => s.id)} />
      <PageClient lang={lang} sections={sections} showHero>
        <div id="contents" className="scroll-mt-20">
          {groups.map((g) => (
            <section key={g.tier} className="mb-10">
              <h2 className="mb-4 text-xl font-bold">{g.label}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {sections
                  .filter((s) => s.tier === g.tier)
                  .map((s) => (
                    <Link
                      key={s.id}
                      href={`/${lang}/guide/${s.id}`}
                      className="rounded-xl border border-zinc-200 p-4 transition-colors hover:border-orange-400 dark:border-zinc-800 dark:hover:border-orange-500"
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-sm text-orange-500">{String(s.order).padStart(2, '0')}</span>
                        <span className="font-semibold">{ko ? s.title_ko : s.title_en}</span>
                      </div>
                      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{ko ? s.description_ko : s.description_en}</p>
                    </Link>
                  ))}
              </div>
            </section>
          ))}
          <Link
            href={`/${lang}/practice`}
            className="block rounded-xl border border-orange-500 p-5 transition-colors hover:bg-orange-500/10"
          >
            <span className="font-semibold text-orange-500">{ko ? '실습 코스 →' : 'Practice courses →'}</span>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              {ko ? '실습 폴더를 열고 /lab 하나로 따라 하는 코스 3개' : 'Three hands-on courses: open the folder and send /lab'}
            </p>
          </Link>
        </div>
      </PageClient>
    </Suspense>
  )
}
