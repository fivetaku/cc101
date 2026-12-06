import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getSectionMetas } from '@/lib/content'
import { getPracticeConfig, getPracticeIntro, getPracticeMarkdown, getPracticeNav, levelLabel } from '@/lib/practice'
import { PageClient } from '@/components/PageClient'
import { PageHero } from '@/components/PageHero'
import { SectionBlock } from '@/components/SectionBlock'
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
  const n = getPracticeConfig().practices.length
  return lang === 'en'
    ? { title: 'Practice — CC101', description: `Open one folder in Claude Code and send /lab to follow ${n} level-graded exercises.` }
    : { title: '실습 코스 — CC101', description: `실습 폴더를 Claude Code로 열고 /lab 하나로 따라 하는 레벨별 실습 ${n}개` }
}

const mdx = { mdxOptions: { remarkPlugins: [remarkGfm] } }

export default async function PracticePage({ params }: PageProps) {
  const { lang: langParam } = await params
  if (langParam !== 'ko' && langParam !== 'en') notFound()
  const lang = langParam as Lang
  const ko = lang === 'ko'
  const { levels, practices } = getPracticeConfig()

  const cards = Object.keys(levels).map((lv) => {
    const items = practices.filter((p) => String(p.level) === lv)
    return {
      num: `Lv.${lv}`,
      title: ko ? levels[lv].ko : levels[lv].en,
      desc: items.map((p) => `${p.order}. ${ko ? p.title_ko : p.title_en}`).join(' · '),
      href: items[0] ? `#${items[0].id}` : undefined,
    }
  }).filter((c) => c.desc)

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <PageClient
        lang={lang}
        sections={getSectionMetas()}
        practice={getPracticeNav(lang)}
        hero={
          <PageHero
            badge={ko ? 'Claude Code 직접 해 보기' : 'Hands-on with Claude Code'}
            title={<><span className="text-orange-500 dark:text-orange-400">{ko ? '실습 코스' : 'Practice'}</span></>}
            introLines={
              ko
                ? ['실습 폴더를 받아 Claude Code 데스크톱 앱으로 열고 /lab 을 보내세요.', `레벨 순서대로 실습 ${practices.length}개를 한 대화에서 이어 갑니다.`]
                : ['Download the practice folder, open it in the Claude Code desktop app, and send /lab.', `${practices.length} exercises in level order, all in one conversation.`]
            }
            cards={cards}
            actions={[
              { href: '/downloads/cc101-lab.zip', label: ko ? '실습 폴더 받기 (cc101-lab.zip)' : 'Download practice folder (cc101-lab.zip)', primary: true, download: true },
              { href: `/${lang}`, label: ko ? '가이드 처음으로' : 'Back to the guide' },
            ]}
          />
        }
      >
        <SectionBlock
          id="practice-start"
          order={0}
          num="▸"
          tier="core"
          title={ko ? '시작 준비' : 'Getting ready'}
          description={ko ? '실습 폴더 열기와 /lab 시작' : 'Open the folder and start /lab'}
          lang={lang}
          wrapCode
        >
          <MDXRemote source={getPracticeIntro(lang)} options={mdx} />
        </SectionBlock>
        {practices.map((p) => (
          <SectionBlock
            key={p.id}
            id={p.id}
            order={100 + p.order}
            num={String(p.order).padStart(2, '0')}
            tier="core"
            title={ko ? p.title_ko : p.title_en}
            description={`${levelLabel(p.level, lang)} · ${ko ? `약 ${p.minutes}분` : `~${p.minutes} min`} — ${ko ? p.description_ko : p.description_en}`}
            lang={lang}
            wrapCode
          >
            <MDXRemote source={getPracticeMarkdown(p, lang)} options={mdx} />
          </SectionBlock>
        ))}
      </PageClient>
    </Suspense>
  )
}
