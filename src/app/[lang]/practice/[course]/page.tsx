import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getPracticeCourses, getPracticeMarkdown } from '@/lib/practice'
import { PracticeShell, PROSE_CLASS } from '@/components/PracticeShell'
import type { Lang } from '@/types'

export const dynamicParams = false

export function generateStaticParams() {
  const courses = getPracticeCourses()
  return ['ko', 'en'].flatMap((lang) => courses.map((c) => ({ lang, course: c.id })))
}

interface PageProps {
  params: Promise<{ lang: string; course: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, course } = await params
  const c = getPracticeCourses().find((x) => x.id === course)
  if (!c) return {}
  return { title: `${lang === 'ko' ? `코스 ${c.order} ${c.title_ko}` : `Course ${c.order} ${c.title_en}`} — CC101` }
}

export default async function PracticeCourse({ params }: PageProps) {
  const { lang: langParam, course } = await params
  if (langParam !== 'ko' && langParam !== 'en') notFound()
  const lang = langParam as Lang
  const ko = lang === 'ko'
  const courses = getPracticeCourses()
  const idx = courses.findIndex((c) => c.id === course)
  if (idx < 0) notFound()
  const c = courses[idx]
  const prev = courses[idx - 1]
  const next = courses[idx + 1]

  return (
    <PracticeShell lang={lang}>
      <Link href={`/${lang}/practice`} className="text-sm text-zinc-500 hover:text-orange-500 dark:text-zinc-400">
        ← {ko ? '실습 코스' : 'Practice Courses'}
      </Link>
      <h1 className="mt-3 mb-2 text-3xl font-bold">
        <span className="mr-2 font-mono text-orange-500">{ko ? `코스 ${c.order}` : `Course ${c.order}`}</span>
        {ko ? c.title_ko : c.title_en}
      </h1>
      <p className="mb-8 text-zinc-500 dark:text-zinc-400">{ko ? c.description_ko : c.description_en}</p>

      <div className={PROSE_CLASS}>
        <MDXRemote source={getPracticeMarkdown(c, lang)} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
      </div>

      <nav className="mt-12 flex justify-between gap-4 border-t border-zinc-200 pt-6 text-sm dark:border-zinc-800">
        {prev ? (
          <Link href={`/${lang}/practice/${prev.id}`} className="hover:text-orange-500">
            ← {ko ? `코스 ${prev.order} ${prev.title_ko}` : `Course ${prev.order} ${prev.title_en}`}
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/${lang}/practice/${next.id}`} className="hover:text-orange-500">
            {ko ? `코스 ${next.order} ${next.title_ko}` : `Course ${next.order} ${next.title_en}`} →
          </Link>
        ) : <span />}
      </nav>
    </PracticeShell>
  )
}
