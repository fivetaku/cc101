import fs from 'fs'
import path from 'path'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getPracticeCourses } from '@/lib/practice'
import { PracticeShell, PROSE_CLASS } from '@/components/PracticeShell'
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
    ? { title: 'Practice Courses — CC101', description: 'Open one folder in Claude Code and send /lab to follow three hands-on courses.' }
    : { title: '실습 코스 — CC101', description: '실습 폴더를 Claude Code로 열고 /lab 하나로 따라 하는 실습 코스 3개' }
}

export default async function PracticeIndex({ params }: PageProps) {
  const { lang: langParam } = await params
  if (langParam !== 'ko' && langParam !== 'en') notFound()
  const lang = langParam as Lang
  const ko = lang === 'ko'
  const courses = getPracticeCourses()
  const intro = fs.readFileSync(path.join(process.cwd(), 'content/ko/practice/index.md'), 'utf-8')

  return (
    <PracticeShell lang={lang}>
      <h1 className="mb-2 text-3xl font-bold">{ko ? '실습 코스' : 'Practice Courses'}</h1>
      <p className="mb-8 text-zinc-500 dark:text-zinc-400">
        {ko ? '폴더 하나, 명령 하나(/lab)로 따라 하는 Claude Code 실습' : 'One folder, one command (/lab): hands-on Claude Code practice'}
      </p>

      <div className="mb-10 grid gap-3">
        {courses.map((c) => (
          <Link
            key={c.id}
            href={`/${lang}/practice/${c.id}`}
            className="rounded-xl border border-zinc-200 p-4 transition-colors hover:border-orange-400 dark:border-zinc-800 dark:hover:border-orange-500"
          >
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-semibold">
                <span className="mr-2 font-mono text-orange-500">{ko ? `코스 ${c.order}` : `Course ${c.order}`}</span>
                {ko ? c.title_ko : c.title_en}
              </span>
              <span className="shrink-0 text-xs text-zinc-400">{ko ? `약 ${c.minutes}분` : `~${c.minutes} min`}</span>
            </div>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{ko ? c.description_ko : c.description_en}</p>
          </Link>
        ))}
      </div>

      <div className={PROSE_CLASS}>
        <MDXRemote source={intro} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
      </div>
    </PracticeShell>
  )
}
