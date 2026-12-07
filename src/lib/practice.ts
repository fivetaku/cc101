import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Lang, NavItem } from '@/types'

const contentDir = path.join(process.cwd(), 'content')

export interface Practice {
  id: string
  order: number
  level: number
  title_ko: string
  title_en: string
  description_ko: string
  description_en: string
  minutes: number
  file_ko: string
  file_en: string
}

interface PracticeConfig {
  levels: Record<string, { ko: string; en: string }>
  practices: Practice[]
}

export function getPracticeConfig(): PracticeConfig {
  const raw = fs.readFileSync(path.join(contentDir, 'practice.json'), 'utf-8')
  const config = JSON.parse(raw) as PracticeConfig
  config.practices.sort((a, b) => a.order - b.order)
  return config
}

export function levelLabel(level: number, lang: Lang) {
  const name = getPracticeConfig().levels[String(level)]
  return `Lv.${level}${name ? ` ${lang === 'ko' ? name.ko : name.en}` : ''}`
}

// 카드·목차용 짧은 제목: 괄호 속 부연을 줄인다
export function shortTitle(t: string) {
  return t.replace(/ \(5단계 한 바퀴\)/, '').replace(/ 플러그인\)/, ')')
}

// 실습 페이지 목차: 시작 준비 + 레벨별 실습(각자 별도 페이지)
export function getPracticeNav(lang: Lang): NavItem[] {
  const ko = lang === 'ko'
  return [
    { id: 'practice-start', num: '▸', title: ko ? '시작 준비' : 'Getting ready', href: `/${lang}/practice`, group: ko ? '시작' : 'Start' },
    ...getPracticeConfig().practices.map((p) => ({
      id: p.id,
      num: String(p.order).padStart(2, '0'),
      title: shortTitle(ko ? p.title_ko : p.title_en),
      href: `/${lang}/practice/${p.id}`,
      group: levelLabel(p.level, lang),
    })),
  ]
}

function readMarkdown(files: string[], lang: Lang): string {
  for (const file of files) {
    try {
      return matter(fs.readFileSync(path.join(contentDir, file), 'utf-8')).content
    } catch {
      // 영문 파일이 없으면 한국어로 대체
    }
  }
  return lang === 'ko' ? '콘텐츠 준비 중입니다.' : 'Coming soon.'
}

export function getPracticeMarkdown(p: Practice, lang: Lang): string {
  return readMarkdown(lang === 'ko' ? [p.file_ko] : [p.file_en, p.file_ko], lang)
}

export function getPracticeIntro(lang: Lang): string {
  return readMarkdown(lang === 'ko' ? ['ko/practice/index.md'] : ['en/practice/index.md', 'ko/practice/index.md'], lang)
}
