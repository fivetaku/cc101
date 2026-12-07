import { getPracticeConfig, levelLabel, shortTitle } from '@/lib/practice'
import type { Lang } from '@/types'

/** 가이드 장 끝의 "직접 해 보기" 상자: 이 장과 이어지는 실습 페이지로 보낸다 */
export function PracticeLinks({ ids, lang }: { ids?: string[]; lang: Lang }) {
  if (!ids?.length) return null
  const ko = lang === 'ko'
  const all = getPracticeConfig().practices
  const items = ids.map((id) => all.find((p) => p.id === id)).filter((p) => p !== undefined)
  if (!items.length) return null
  return (
    <aside className="not-prose mt-10 rounded-xl border border-orange-500/40 bg-orange-500/5 p-5">
      <p className="mb-3 text-sm font-semibold text-orange-600 dark:text-orange-400">
        {ko ? '▸ 이 장을 직접 해 보기' : '▸ Try it hands-on'}
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {items.map((p) => (
          <li key={p.id}>
            <a
              href={`/${lang}/practice/${p.id}`}
              className="block rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm transition-colors hover:border-orange-400 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <span className="block text-xs text-zinc-400">{ko ? `실습 ${p.order}` : `Practice ${p.order}`} · {levelLabel(p.level, lang)}</span>
              <span className="font-semibold text-zinc-800 dark:text-zinc-100">{shortTitle(ko ? p.title_ko : p.title_en)} →</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}
