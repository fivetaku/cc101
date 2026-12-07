import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getSectionMetas } from '@/lib/content'
import { PageClient } from '@/components/PageClient'
import { PageHero } from '@/components/PageHero'
import { SectionList } from '@/components/SectionList'
import { NextPageLink } from '@/components/NextPageLink'
import type { Lang } from '@/types'

export const dynamicParams = false

export function generateStaticParams() {
  return [{ lang: 'ko' }, { lang: 'en' }]
}

interface PageProps {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params
  return lang === 'en'
    ? { title: 'Advanced — CC101', description: 'MCP, hooks, skills, subagents, workspace design, cost, automation, remote and cloud', openGraph: { images: [{ url: 'https://cc101.axwith.com/og-v15.png' }] }, twitter: { card: 'summary_large_image', images: ['https://cc101.axwith.com/og-v15.png'] } }
    : { title: '고급 확장 — CC101', description: 'MCP, 훅, 스킬, 서브에이전트, 워크스페이스 설계, 비용, 자동화, 원격·클라우드', openGraph: { images: [{ url: 'https://cc101.axwith.com/og-v15.png' }] }, twitter: { card: 'summary_large_image', images: ['https://cc101.axwith.com/og-v15.png'] } }
}

export default async function AdvancedPage({ params }: PageProps) {
  const { lang: langParam } = await params
  if (langParam !== 'ko' && langParam !== 'en') notFound()
  const lang = langParam as Lang
  const ko = lang === 'ko'
  const sections = getSectionMetas()
  const advanced = sections.filter((s) => s.tier === 'advanced')

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <PageClient
        lang={lang}
        sections={sections}
       
        hero={
          <PageHero
            badge={ko ? 'Claude Code 한국어 입문 가이드' : 'Claude Code Korean Beginner Guide'}
            title={<><span className="text-orange-500 dark:text-orange-400">{ko ? '고급 확장' : 'Advanced'}</span></>}
            introLines={
              ko
                ? [`기초 필수를 마쳤다면 더 강력하게 쓰는 ${advanced.length}개 장입니다.`, '필요한 장부터 골라 읽어도 됩니다.']
                : [`${advanced.length} chapters for power users, once you finish the core essentials.`, 'Read them in any order.']
            }
            actions={[
              { href: `/${lang}`, label: ko ? '← 기초 필수' : '← Core Essentials' },
              { href: `/${lang}/practice`, label: ko ? '실습 코스' : 'Practice', primary: true },
            ]}
          />
        }
      >
        <SectionList lang={lang} tier="advanced" />
        <NextPageLink href={`/${lang}/practice`} label={ko ? '다 읽었다면: 실습 코스로 직접 해 보기 →' : 'Done reading: try the practice →'} />
      </PageClient>
    </Suspense>
  )
}
