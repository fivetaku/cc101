import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Lang } from '@/types'

const contentDir = path.join(process.cwd(), 'content')

export interface PracticeCourse {
  id: string
  order: number
  title_ko: string
  title_en: string
  description_ko: string
  description_en: string
  minutes: number
  file_ko: string
  file_en: string
}

export function getPracticeCourses(): PracticeCourse[] {
  const raw = fs.readFileSync(path.join(contentDir, 'practice.json'), 'utf-8')
  const { courses } = JSON.parse(raw) as { courses: PracticeCourse[] }
  return courses.sort((a, b) => a.order - b.order)
}

export function getPracticeMarkdown(course: PracticeCourse, lang: Lang): string {
  for (const file of lang === 'ko' ? [course.file_ko] : [course.file_en, course.file_ko]) {
    try {
      return matter(fs.readFileSync(path.join(contentDir, file), 'utf-8')).content
    } catch {
      // 영문 파일이 없으면 한국어로 대체
    }
  }
  return lang === 'ko' ? '콘텐츠 준비 중입니다.' : 'Coming soon.'
}
