'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

type NavLink = { href: string; icon: string; label: string; match?: string }

const LINKS: NavLink[] = [
  { href: '/admin', icon: 'fa-chart-pie', label: 'Dashboard' },
  { href: '/admin/categories', icon: 'fa-tags', label: 'Kategori' },
  { href: '/admin/equipment', icon: 'fa-tractor', label: 'Alat Berat' },
  { href: '/admin/services', icon: 'fa-cogs', label: 'Layanan' },
  { href: '/admin/service-areas', icon: 'fa-map-marked-alt', label: 'Area Layanan' },
  { href: '/admin/projects', icon: 'fa-helmet-safety', label: 'Proyek' },
  { href: '/admin/testimonials', icon: 'fa-comment-dots', label: 'Testimoni' },
  { href: '/admin/blog', icon: 'fa-newspaper', label: 'Blog' },
  { href: '/admin/faqs', icon: 'fa-question-circle', label: 'FAQ' },
  {
    href: '/admin/contacts',
    icon: 'fa-envelope',
    label: 'Pesan Masuk',
    match: '/admin/contacts',
  },
]

const TABS: NavLink[] = [
  LINKS[0],
  { ...LINKS[2], label: 'Alat' },
  LINKS[LINKS.length - 1],
]

function isActive(pathname: string, link: NavLink) {
  const base = link.match ?? link.href
  if (base === '/admin') return pathname === '/admin'
  return pathname === base || pathname.startsWith(`${base}/`)
}

export function AdminSidebar({ unreadCount }: { unreadCount: number }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return

    const focusable = () =>
      Array.from(
        drawerRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      )

    focusable()[0]?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        menuButtonRef.current?.focus()
        return
      }

      if (event.key !== 'Tab') return
      const items = focusable()
      if (items.length === 0) return

      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  const close = () => {
    setOpen(false)
    menuButtonRef.current?.focus()
  }

  return (
    <>
      <div
        onClick={close}
        className={`fixed inset-0 z-30 bg-black/50 lg:hidden ${open ? 'block' : 'hidden'}`}
        aria-hidden="true"
      />

      <aside
        ref={drawerRef}
        id="admin-drawer"
        className={`w-64 bg-ink text-white flex flex-col fixed inset-y-0 left-0 z-40 transition-transform duration-300 ${
          open ? '' : 'max-lg:-translate-x-full'
        }`}
      >
        <div className="px-6 py-5 border-b border-gray-700">
          <Link
            href="/admin"
            onClick={close}
            className="inline-flex min-h-11 items-center text-xl font-bold tracking-wide"
          >
            <i className="fas fa-tractor text-brand mr-2" />
            AlatBerat Admin
          </Link>
        </div>

        <nav aria-label="Daftar halaman admin" className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          {LINKS.map((link) => {
            const active = isActive(pathname, link)
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-11 items-center px-4 py-2.5 text-sm rounded-lg transition duration-200 ${
                  active
                    ? 'bg-brand text-ink font-semibold'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <i className={`fas ${link.icon} w-5 text-center mr-3`} />
                <span>{link.label}</span>
                {link.href === '/admin/contacts' && unreadCount > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        <div className="px-4 py-4 border-t border-gray-700">
          <Link
            href="/"
            target="_blank"
            onClick={close}
            className="flex min-h-11 items-center px-4 py-2.5 text-sm rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition"
          >
            <i className="fas fa-globe w-5 text-center mr-3" />
            <span>Lihat Situs</span>
          </Link>
        </div>
      </aside>

      <nav
        aria-label="Navigasi utama admin"
        className="fixed inset-x-0 bottom-0 z-20 flex items-stretch justify-around border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        {TABS.map((tab) => {
          const active = isActive(pathname, tab)
          const showBadge = tab.href === '/admin/contacts' && unreadCount > 0

          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? 'page' : undefined}
              className={`relative flex min-h-[60px] min-w-[72px] flex-1 flex-col items-center justify-center gap-1 px-2 py-2 text-[11px] font-medium transition-colors ${
                active ? 'text-brand' : 'text-gray-500 hover:text-ink'
              }`}
            >
              <i className={`fas ${tab.icon} text-lg`} />
              <span>{tab.label === 'Pesan Masuk' ? 'Pesan' : tab.label}</span>
              {showBadge && (
                <span className="absolute right-2 top-1 min-w-5 rounded-full bg-red-500 px-1.5 text-center text-[10px] font-bold leading-5 text-white">
                  {unreadCount}
                </span>
              )}
            </Link>
          )
        })}

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Buka menu navigasi"
          aria-expanded={open}
          aria-controls="admin-drawer"
          className="flex min-h-[60px] min-w-[72px] flex-1 flex-col items-center justify-center gap-1 px-2 py-2 text-[11px] font-medium text-gray-500 transition-colors hover:text-ink"
        >
          <i className="fas fa-bars text-lg" />
          <span>Menu</span>
        </button>
      </nav>
    </>
  )
}
