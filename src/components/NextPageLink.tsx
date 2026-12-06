/** 페이지 끝의 다음 페이지 버튼 */
export function NextPageLink({ href, label }: { href: string; label: string }) {
  return (
    <div className="border-t border-zinc-200 py-10 text-center dark:border-zinc-800">
      <a href={href} className="inline-block rounded-lg border border-orange-500 px-6 py-3 text-sm font-semibold text-orange-600 transition-colors hover:bg-orange-500 hover:text-white dark:text-orange-400">
        {label}
      </a>
    </div>
  )
}
