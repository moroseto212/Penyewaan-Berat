import Link from 'next/link'
import type { ReactNode } from 'react'

function tableId(head: string[]) {
  const key = head.join('|')
  let hash = 0
  for (let index = 0; index < key.length; index += 1) {
    hash = (hash * 31 + key.charCodeAt(index)) | 0
  }
  return `t${key.length}${Math.abs(hash).toString(36)}`
}

export function PageHeader({
  title,
  description,
  backHref,
  backLabel = 'Kembali',
  actions,
}: {
  title: string
  description?: string
  backHref?: string
  backLabel?: string
  actions?: ReactNode
}) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div>
        {backHref && (
          <Link
            href={backHref}
            className="inline-flex min-h-11 items-center text-xs text-gray-500 hover:text-brand transition mb-2"
          >
            <i className="fas fa-arrow-left mr-1" />
            {backLabel}
          </Link>
        )}
        <h1 className="text-2xl font-bold text-ink">{title}</h1>
        {description && <p className="text-gray-500 text-sm mt-1">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}

export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  const id = tableId(head)
  // Label kartu mobile diambil dari header yang sama dengan tabel desktop.
  const labels = head
    .map(
      (label, index) =>
        `[data-admin-table="${id}"] tbody td:nth-child(${index + 1})::before{content:${JSON.stringify(label).replace(/</g, '\\3C ')}}`,
    )
    .join('')

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `@media (max-width:1023px){${labels}}` }} />
      <div className="overflow-x-auto">
        <table data-admin-table={id} className="admin-table w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-xs text-gray-500 uppercase tracking-wide">
              {head.map((column) => (
                <th key={column} className="pb-3 font-medium whitespace-nowrap">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </>
  )
}

export function Td({
  children,
  className = '',
}: {
  children?: ReactNode
  className?: string
}) {
  return <td className={`py-3 pr-4 align-middle ${className}`}>{children}</td>
}
