import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getSectionMetas } from '@/lib/content'
import { getPracticeNav } from '@/lib/practice'
import { PageClient } from '@/components/PageClient'
import { Hero } from '@/components/Hero'
import { SectionList } from '@/components/SectionList'
import { HashRedirect } from '@/components/HashRedirect'
import { NextPageLink } from '@/components/NextPageLink'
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
  const advancedIds = sections.filter((s) => s.tier === 'advanced').map((s) => s.id)

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <HashRedirect lang={lang} advancedIds={advancedIds} />
      <PageClient lang={lang} sections={sections} practice={getPracticeNav(lang)} hero={<Hero lang={lang} />}>
        <SectionList lang={lang} tier="core" />
        <NextPageLink href={`/${lang}/advanced`} label={lang === 'ko' ? '다음: 고급 확장 →' : 'Next: Advanced →'} />
      </PageClient>
    </Suspense>
  )
}
