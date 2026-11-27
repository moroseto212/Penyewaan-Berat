'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'

export type MobileAction = {
  label: string
  href?: string
  icon?: string
  tone?: 'primary' | 'dark' | 'green' | 'muted'
}

export const PUBLIC_ACTIONS: MobileAction[] = [
  { label: 'Katalog', href: '/katalog-alat', icon: 'fas fa-truck', tone: 'primary' },
  { label: 'Kontak', href: '/kontak', icon: 'fas fa-phone-alt', tone: 'dark' },
]

const TONES: Record<NonNullable<MobileAction['tone']>, string> = {
  primary: 'bg-brand text-ink hover:bg-brand-dark',
  dark: 'bg-ink text-white hover:bg-gray-800',
  green: 'bg-green-500 text-white hover:bg-green-600',
  muted: 'bg-gray-100 text-gray-600',
}

const subscribe = () => () => {}
const getSnapshot = () => true
const getServerSnapshot = () => false

/** Bar aksi bawah untuk mobile. Di desktop tidak dirender. */
export function MobileActionBar({ actions }: { actions: MobileAction[] }) {
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const content = (
    <>
      <nav
        aria-label="Aksi cepat"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-2px_10px_rgba(31,31,31,0.08)] lg:hidden"
      >
        <div
          className={`mx-auto grid max-w-md gap-2 ${actions.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}
        >
          {actions.map((action) => {
            const className = `inline-flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-semibold transition-colors ${TONES[action.tone ?? 'primary']}`

            return action.href ? (
              <Link key={action.label} href={action.href} className={className}>
                {action.icon && <i className={`${action.icon} mr-2`} />}
                {action.label}
              </Link>
            ) : (
              <span key={action.label} className={className}>
                {action.icon && <i className={`${action.icon} mr-2`} />}
                {action.label}
              </span>
            )
          })}
        </div>
      </nav>
      <div className="h-16 lg:hidden" aria-hidden="true" />
    </>
  )

  return mounted ? createPortal(content, document.body) : null
}
