'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { NAV_CATALOG, NAV_SERVICES } from '@/lib/site'

type NavItem = { label: string; href: string }

const DESKTOP_LINKS: NavItem[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang Kami', href: '/tentang-kami' },
  { label: 'Proyek Kami', href: '/proyek' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Kontak', href: '/kontak' },
]

function isActive(pathname: string, href: string, prefix = false) {
  if (href === '/') return pathname === '/'
  return prefix ? pathname.startsWith(href) : pathname === href
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [openCatalog, setOpenCatalog] = useState(false)
  const [openServices, setOpenServices] = useState(false)
  const [openDesktopCatalog, setOpenDesktopCatalog] = useState(false)
  const [openDesktopServices, setOpenDesktopServices] = useState(false)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      setOpenCatalog(false)
      setOpenServices(false)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <nav data-site-header="" className="bg-ink sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-xl font-bold tracking-wide text-brand sm:text-2xl"
          >
            <i className="fas fa-tractor mr-2" />
            AlatBerat
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center space-x-1">
            {DESKTOP_LINKS.slice(0, 2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex min-h-[44px] items-center px-3 py-2 text-sm font-medium transition-colors hover:text-brand ${
                  isActive(pathname, link.href) ? 'text-brand' : 'text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div
              className="relative"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpenDesktopCatalog(false)
              }}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openDesktopCatalog}
                aria-controls="desktop-catalog-menu"
                onClick={() => setOpenDesktopCatalog((value) => !value)}
                className={`flex min-h-[44px] items-center px-3 py-2 text-sm font-medium transition-colors hover:text-brand ${
                  isActive(pathname, '/katalog-alat', true) ? 'text-brand' : 'text-white'
                }`}
              >
                Katalog Alat
                <i className="fas fa-chevron-down ml-1 text-xs" />
              </button>
              <div
                id="desktop-catalog-menu"
                className={`absolute left-0 w-56 bg-white rounded-b-lg shadow-xl transition-all duration-200 z-50 border-t-2 border-brand ${
                  openDesktopCatalog ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}
              >
                {NAV_CATALOG.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenDesktopCatalog(false)}
                    className="flex min-h-[44px] items-center px-4 py-3 text-sm text-[#333333] hover:bg-surface hover:text-brand transition-colors"
                  >
                    <i className={`fas ${item.icon} mr-2 text-brand`} />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div
              className="relative"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpenDesktopServices(false)
              }}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openDesktopServices}
                aria-controls="desktop-services-menu"
                onClick={() => setOpenDesktopServices((value) => !value)}
                className={`flex min-h-[44px] items-center px-3 py-2 text-sm font-medium transition-colors hover:text-brand ${
                  isActive(pathname, '/layanan', true) ||
                  isActive(pathname, '/area-layanan')
                    ? 'text-brand'
                    : 'text-white'
                }`}
              >
                Layanan
                <i className="fas fa-chevron-down ml-1 text-xs" />
              </button>
              <div
                id="desktop-services-menu"
                className={`absolute left-0 w-56 bg-white rounded-b-lg shadow-xl transition-all duration-200 z-50 border-t-2 border-brand ${
                  openDesktopServices ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}
              >
                {NAV_SERVICES.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenDesktopServices(false)}
                    className="flex min-h-[44px] items-center px-4 py-3 text-sm text-[#333333] hover:bg-surface hover:text-brand transition-colors"
                  >
                    <i className={`fas ${item.icon} mr-2 text-brand`} />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {DESKTOP_LINKS.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex min-h-[44px] items-center px-3 py-2 text-sm font-medium transition-colors hover:text-brand ${
                  isActive(pathname, link.href) ? 'text-brand' : 'text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <form action="/katalog-alat" className="hidden lg:flex items-center">
            <div className="relative">
              <input
                type="text"
                name="search"
                placeholder="Cari alat..."
                className="h-11 w-48 pl-10 pr-4 bg-ink-soft text-white text-sm rounded-full border border-gray-600 focus:outline-none focus:border-brand transition-colors placeholder-gray-400"
              />
              <button
                type="submit"
                aria-label="Cari alat"
                className="absolute left-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-gray-400 hover:text-brand"
              >
                <i className="fas fa-search" />
              </button>
            </div>
          </form>

          {/* Mobile toggle */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 px-2 text-sm font-medium text-white hover:text-brand focus:outline-none"
            >
              <i className={`fas ${open ? 'fa-xmark' : 'fa-bars'} text-xl sm:text-2xl`} />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="lg:hidden bg-ink border-t border-gray-700">
          <div className="px-4 py-3">
            <form action="/katalog-alat">
              <div className="relative">
                <input
                  type="text"
                  name="search"
                  placeholder="Cari alat..."
                  className="h-11 w-full pl-10 pr-4 bg-ink-soft text-white text-sm rounded-full border border-gray-600 focus:outline-none focus:border-brand transition-colors placeholder-gray-400"
                />
                <button
                  type="submit"
                  aria-label="Cari alat"
                  className="absolute left-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-gray-400"
                >
                  <i className="fas fa-search" />
                </button>
              </div>
            </form>
          </div>

          {DESKTOP_LINKS.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`flex min-h-[44px] items-center px-4 py-3 text-sm font-medium transition-colors ${
                isActive(pathname, link.href)
                  ? 'text-brand bg-ink-soft'
                  : 'text-white hover:text-brand hover:bg-ink-soft'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div>
            <button
              type="button"
              aria-expanded={openCatalog}
              aria-controls="mobile-catalog-menu"
              onClick={() => setOpenCatalog((value) => !value)}
              className="flex min-h-[44px] w-full items-center justify-between px-4 py-3 text-sm font-medium text-white hover:text-brand hover:bg-ink-soft transition-colors"
            >
              <span>Katalog Alat</span>
              <i
                className={`fas fa-chevron-down text-xs transition-transform ${openCatalog ? 'rotate-180' : ''}`}
              />
            </button>
            {openCatalog && (
              <div id="mobile-catalog-menu" className="bg-ink-soft">
                {NAV_CATALOG.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setOpen(false)
                      setOpenCatalog(false)
                    }}
                    className="flex min-h-[44px] items-center px-8 py-2 text-sm text-gray-300 hover:text-brand transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <button
              type="button"
              aria-expanded={openServices}
              aria-controls="mobile-services-menu"
              onClick={() => setOpenServices((value) => !value)}
              className="flex min-h-[44px] w-full items-center justify-between px-4 py-3 text-sm font-medium text-white hover:text-brand hover:bg-ink-soft transition-colors"
            >
              <span>Layanan</span>
              <i
                className={`fas fa-chevron-down text-xs transition-transform ${openServices ? 'rotate-180' : ''}`}
              />
            </button>
            {openServices && (
              <div id="mobile-services-menu" className="bg-ink-soft">
                {NAV_SERVICES.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setOpen(false)
                      setOpenServices(false)
                    }}
                    className="flex min-h-[44px] items-center px-8 py-2 text-sm text-gray-300 hover:text-brand transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {DESKTOP_LINKS.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`flex min-h-[44px] items-center px-4 py-3 text-sm font-medium transition-colors ${
                isActive(pathname, link.href)
                  ? 'text-brand bg-ink-soft'
                  : 'text-white hover:text-brand hover:bg-ink-soft'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
