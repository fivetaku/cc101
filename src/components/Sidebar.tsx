'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type { SectionMeta, Lang, NavItem } from '@/types'
import { trackTocClick } from '@/lib/analytics'

interface SidebarProps {
  sections: SectionMeta[]
  practice?: NavItem[]
  lang: Lang
  onLinkClick?: () => void
  isMobile?: boolean
}

// 장이 어느 페이지에 있는지: 기초 필수는 /ko, 고급 확장은 /ko/advanced, 실습은 /ko/practice
export function sectionPath(lang: Lang, tier: SectionMeta['tier']) {
  return tier === 'advanced' ? `/${lang}/advanced` : `/${lang}`
}

export function Sidebar({ sections, practice = [], lang, onLinkClick, isMobile = false }: SidebarProps) {
  const pathname = usePathname().replace(/\/$/, '')
  const [activeId, setActiveId] = useState<string>('')
  const [showAdvanced, setShowAdvanced] = useState(true)
  const navRef = useRef<HTMLElement>(null)

  // Auto-scroll sidebar to keep active item visible
  // NOTE: Do NOT use scrollIntoView here — it scrolls the window too, causing page jump feedback loop
  useEffect(() => {
    if (!activeId || !navRef.current) return
    const activeEl = navRef.current.querySelector(`a[data-id="${activeId}"]`) as HTMLElement | null
    if (!activeEl) return

    const scrollContainer = navRef.current.parentElement
    if (!scrollContainer) return

    const containerRect = scrollContainer.getBoundingClientRect()
    const elRect = activeEl.getBoundingClientRect()

    if (elRect.top < containerRect.top || elRect.bottom > containerRect.bottom) {
      const offset = elRect.top - containerRect.top - containerRect.height / 2 + elRect.height / 2
      scrollContainer.scrollBy({ top: offset, behavior: 'smooth' })
    }
  }, [activeId])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-20% 0% -70% 0%' }
    )
    if (practice.length > 0) return
    sections.map((s) => s.id).forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sections, practice])

  const hrefFor = (path: string, id: string) => (path === pathname ? `#${id}` : `${path}#${id}`)

  const coreSections = sections.filter((s) => s.tier === 'core')
  const advancedSections = sections.filter((s) => s.tier === 'advanced')
  const groupLabel = 'mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500'

  // 실습 페이지: 실습 목차만 레벨별로
  if (practice.length > 0) {
    const groups = [...new Set(practice.map((p) => p.group))]
    return (
      <nav ref={navRef} className="flex flex-col gap-1">
        <a href={`/${lang}`} className="mb-3 px-2 text-xs text-zinc-400 hover:text-orange-500 dark:text-zinc-500">
          {lang === 'ko' ? '← 가이드로' : '← Back to guide'}
        </a>
        {groups.map((g) => (
          <div key={g} className="mb-2">
            <p className={groupLabel}>{g}</p>
            {practice.filter((p) => p.group === g).map((p) => (
              <SidebarItem
                key={p.id}
                id={p.id}
                href={p.href}
                num={p.num}
                title={p.title}
                lang={lang}
                isActive={pathname === p.href}
                onLinkClick={onLinkClick}
                isMobile={isMobile}
              />
            ))}
          </div>
        ))}
      </nav>
    )
  }

  return (
    <nav ref={navRef} className="flex flex-col gap-1">
      {/* Core sections */}
      <div className="mb-2">
        <p className={groupLabel}>{lang === 'ko' ? '기초 필수' : 'Core Essentials'}</p>
        {coreSections.map((section) => (
          <SidebarItem
            key={section.id}
            id={section.id}
            href={hrefFor(sectionPath(lang, section.tier), section.id)}
            num={String(section.order).padStart(2, '0')}
            title={lang === 'ko' ? section.title_ko : section.title_en}
            badge={lang === 'ko' ? section.badge : (section.badge_en ?? section.badge)}
            lang={lang}
            isActive={activeId === section.id}
            onLinkClick={onLinkClick}
            isMobile={isMobile}
          />
        ))}
      </div>

      {/* Advanced sections */}
      <div className="mb-2">
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="mb-2 flex w-full items-center justify-between px-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 transition-colors hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300"
        >
          <span>{lang === 'ko' ? '고급 확장' : 'Advanced'}</span>
          <span className="text-zinc-300 dark:text-zinc-600">{showAdvanced ? '▾' : '▸'}</span>
        </button>
        {showAdvanced &&
          advancedSections.map((section) => (
            <SidebarItem
              key={section.id}
              id={section.id}
              href={hrefFor(sectionPath(lang, section.tier), section.id)}
              num={String(section.order).padStart(2, '0')}
              title={lang === 'ko' ? section.title_ko : section.title_en}
              badge={lang === 'ko' ? section.badge : (section.badge_en ?? section.badge)}
              lang={lang}
              isActive={activeId === section.id}
              onLinkClick={onLinkClick}
              isMobile={isMobile}
            />
          ))}
      </div>

      {/* Practice: 별도 페이지로 */}
      <a
        href={`/${lang}/practice`}
        onClick={onLinkClick}
        className="mt-2 rounded-md border border-orange-500/40 px-2 py-2 text-sm font-semibold text-orange-600 transition-colors hover:bg-orange-500/10 dark:text-orange-400"
      >
        {lang === 'ko' ? '실습 코스 10개 →' : 'Practice (10) →'}
      </a>
    </nav>
  )
}

function SidebarItem({
  id,
  href,
  num,
  title,
  badge,
  lang,
  isActive,
  onLinkClick,
  isMobile = false,
}: {
  id: string
  href: string
  num: string
  title: string
  badge?: string
  lang: Lang
  isActive: boolean
  onLinkClick?: () => void
  isMobile?: boolean
}) {
  const handleClick = () => {
    trackTocClick({ target_section: id, is_mobile: isMobile, lang })
    onLinkClick?.()
  }

  return (
    <a
      href={href}
      data-id={id}
      onClick={handleClick}
      className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors ${
        isActive
          ? 'bg-orange-500/10 text-orange-500 dark:text-orange-400'
          : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-200'
      }`}
    >
      <span className="w-5 text-center font-mono text-xs text-zinc-300 dark:text-zinc-600">{num}</span>
      <span className="truncate">{title}</span>
      {badge && (
        <span className="ml-auto shrink-0 rounded bg-orange-500/20 px-1 py-0.5 text-xs text-orange-500 dark:text-orange-400">
          {badge}
        </span>
      )}
    </a>
  )
}
