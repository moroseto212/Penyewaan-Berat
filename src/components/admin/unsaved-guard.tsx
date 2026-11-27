'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Peringatan draf belum disimpan. Hanya memantau form di dalam wrapper dan
 * tautan di dalamnya, supaya navigasi sidebar/admin lain tidak ikut terkena.
 */
export function UnsavedGuard({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const dirtyRef = useRef(false)

  useEffect(() => {
    const root = rootRef.current
    const form = root?.querySelector('form')
    if (!root || !form) return

    const markDirty = (event: Event) => {
      if ((event.target as HTMLElement | null)?.closest('[data-no-guard]')) return
      dirtyRef.current = true
    }
    const markClean = () => {
      dirtyRef.current = false
    }

    const beforeUnload = (event: BeforeUnloadEvent) => {
      if (!dirtyRef.current) return
      event.preventDefault()
      event.returnValue = ''
    }

    const onClickCapture = (event: MouseEvent) => {
      if (!dirtyRef.current || event.defaultPrevented || event.button !== 0) return
      const anchor = (event.target as HTMLElement | null)?.closest('a')
      if (!anchor || !root.contains(anchor) || anchor.target === '_blank') return
      const href = anchor.getAttribute('href')
      if (!href || href.startsWith('#')) return

      if (window.confirm('Perubahan belum disimpan. Tetap tinggalkan halaman ini?')) {
        dirtyRef.current = false
      } else {
        event.preventDefault()
        event.stopPropagation()
      }
    }

    form.addEventListener('input', markDirty)
    form.addEventListener('change', markDirty)
    form.addEventListener('submit', markClean)
    window.addEventListener('beforeunload', beforeUnload)
    document.addEventListener('click', onClickCapture, true)

    return () => {
      form.removeEventListener('input', markDirty)
      form.removeEventListener('change', markDirty)
      form.removeEventListener('submit', markClean)
      window.removeEventListener('beforeunload', beforeUnload)
      document.removeEventListener('click', onClickCapture, true)
    }
  }, [])

  return (
    <div ref={rootRef} className="contents">
      {children}
    </div>
  )
}
