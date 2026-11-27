import Link from 'next/link'

import type { EquipmentSort } from '@/lib/queries'
import type { Category } from '@/lib/supabase/types'

export const SORTS: { value: EquipmentSort; label: string }[] = [
  { value: 'terbaru', label: 'Terbaru' },
  { value: 'termurah', label: 'Harga Termurah' },
  { value: 'termahal', label: 'Harga Termahal' },
  { value: 'nama-asc', label: 'Nama A-Z' },
  { value: 'nama-desc', label: 'Nama Z-A' },
]

export const STATUS_OPTIONS: { value: string; label: string }[] = [
  { value: 'available', label: 'Tersedia' },
  { value: 'rented', label: 'Disewa' },
  { value: 'maintenance', label: 'Dalam Perawatan' },
]

/** Form filter katalog. `idPrefix` menjaga label tetap unik saat panel dirender dua kali. */
export function EquipmentFilterForm({
  idPrefix,
  search,
  category,
  status,
  sort,
  categories,
}: {
  idPrefix: string
  search: string
  category: string
  status: string
  sort: EquipmentSort
  categories: Category[]
}) {
  const fieldClass =
    'w-full min-h-11 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-colors'
  const pillClass =
    'inline-flex min-h-11 items-center px-4 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-600 transition-all hover:border-brand peer-checked:bg-brand peer-checked:text-ink peer-checked:border-brand peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40'

  return (
    <form action="/katalog-alat" method="GET">
      <div className="mb-3">
        <label htmlFor={`${idPrefix}-search`} className="block text-sm font-medium text-ink mb-1.5">
          Cari
        </label>
        <div className="relative">
          <input
            id={`${idPrefix}-search`}
            type="text"
            name="search"
            defaultValue={search}
            placeholder="Nama alat..."
            className={`${fieldClass} pl-10`}
          />
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
        </div>
      </div>

      <div className="mb-3">
        <label
          htmlFor={`${idPrefix}-category`}
          className="block text-sm font-medium text-ink mb-1.5"
        >
          Kategori
        </label>
        <div className="relative">
          <select
            id={`${idPrefix}-category`}
            name="category"
            defaultValue={category}
            className={`${fieldClass} appearance-none cursor-pointer pr-9`}
          >
            <option value="">Semua Kategori</option>
            {categories.map((item) => (
              <option key={item.id} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
          <i className="fas fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-xs" />
        </div>
      </div>

      <fieldset className="mb-3">
        <legend className="block text-sm font-medium text-ink mb-1.5">Status</legend>
        <div className="flex flex-wrap gap-2">
          <label className="cursor-pointer">
            <input
              type="radio"
              name="status"
              value=""
              defaultChecked={!status}
              className="peer sr-only"
            />
            <span className={pillClass}>Semua</span>
          </label>
          {STATUS_OPTIONS.map((option) => (
            <label key={option.value} className="cursor-pointer">
              <input
                type="radio"
                name="status"
                value={option.value}
                defaultChecked={status === option.value}
                className="peer sr-only"
              />
              <span className={pillClass}>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mb-3">
        <label htmlFor={`${idPrefix}-sort`} className="block text-sm font-medium text-ink mb-1.5">
          Urutkan
        </label>
        <div className="relative">
          <select
            id={`${idPrefix}-sort`}
            name="sort"
            defaultValue={sort}
            className={`${fieldClass} appearance-none cursor-pointer pr-9`}
          >
            {SORTS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <i className="fas fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-xs" />
        </div>
      </div>

      <button
        type="submit"
        className="w-full min-h-11 px-6 bg-brand text-ink text-sm font-semibold rounded-lg hover:bg-yellow-400 transition-colors"
      >
        <i className="fas fa-search mr-2" />
        Terapkan Filter
      </button>

      <Link
        href="/katalog-alat"
        className="block w-full min-h-11 text-center mt-2 px-6 py-2 bg-white border border-gray-200 text-sm text-gray-500 font-medium rounded-lg hover:bg-gray-50 hover:text-brand transition-colors"
      >
        <i className="fas fa-undo mr-1" />
        Reset Filter
      </Link>
    </form>
  )
}
