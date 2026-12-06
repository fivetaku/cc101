'use client'

import { useEffect } from 'react'

// 예전 한 페이지 주소(/ko#20-skills)로 들어온 고급 확장 장은 /ko/advanced#20-skills로 보낸다
export function HashRedirect({ lang, advancedIds }: { lang: string; advancedIds: string[] }) {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (advancedIds.includes(id)) window.location.replace(`/${lang}/advanced#${id}`)
  }, [lang, advancedIds])
  return null
}
