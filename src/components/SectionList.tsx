import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getAllSectionMarkdowns } from '@/lib/content'
import { SectionBlock } from '@/components/SectionBlock'
import { PracticeLinks } from '@/components/PracticeLinks'
import type { Lang, SectionTier } from '@/types'

/** 한 페이지에 이어 보이는 장 묶음(기초 필수 또는 고급 확장) */
export function SectionList({ lang, tier }: { lang: Lang; tier: SectionTier }) {
  return (
    <>
      {getAllSectionMarkdowns(lang, tier).map(({ meta, markdown }) => (
        <SectionBlock
          key={meta.id}
          id={meta.id}
          order={meta.order}
          tier={meta.tier}
          title={lang === 'ko' ? meta.title_ko : meta.title_en}
          description={lang === 'ko' ? meta.description_ko : meta.description_en}
          badge={lang === 'ko' ? meta.badge : (meta.badge_en ?? meta.badge)}
          lang={lang}
        >
          <MDXRemote source={markdown} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
          <PracticeLinks ids={meta.practice} lang={lang} />
        </SectionBlock>
      ))}
    </>
  )
}
