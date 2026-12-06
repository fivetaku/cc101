'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

// 예전 한 페이지 주소(/ko#09-core-concepts)로 들어오면 장별 페이지로 보낸다
export function HashRedirect({ lang, ids }: { lang: string; ids: string[] }) {
  const router = useRouter()
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (ids.includes(id)) router.replace(`/${lang}/guide/${id}`)
  }, [lang, ids, router])
  return null
}
