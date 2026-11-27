import Link from 'next/link'

import { EquipmentCard } from '@/components/equipment-card'
import { EquipmentFilterForm, SORTS } from '@/components/equipment-filter-form'
import { MobileActionBar, PUBLIC_ACTIONS } from '@/components/mobile-action-bar'
import { PageHero } from '@/components/page-hero'
import { Pagination } from '@/components/pagination'
import { pageMetadata } from '@/lib/metadata'
import { getCategories, getEquipmentList } from '@/lib/queries'
import { toPage, toParam } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Katalog Alat Berat',
  description:
    'Temukan alat berat yang sesuai dengan kebutuhan proyek Anda: excavator, bulldozer, dump truck, crane, forklift, dan lainnya. Tersedia untuk disewa dengan harga terbaik.',
  path: '/katalog-alat',
})

const PER_PAGE = 12

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function EquipmentIndexPage({ searchParams }: Props) {
  const params = await searchParams
  const search = toParam(params.search)
  const category = toParam(params.category)
  const status = toParam(params.status)
  const sortParam = toParam(params.sort)
  const page = toPage(params.page)

  const sort = SORTS.find((item) => item.value === sortParam)?.value ?? 'terbaru'

  const [categories, result] = await Promise.all([
    getCategories(),
    getEquipmentList({ search, category, status, sort, page, perPage: PER_PAGE }),
  ])

  const query: Record<string, string> = {}
  if (search) query.search = search
  if (category) query.category = category
  if (status) query.status = status
  if (sort !== 'terbaru') query.sort = sort

  return (
    <>
      <PageHero
        title="Katalog Alat Berat"
        subtitle="Temukan alat berat yang sesuai dengan kebutuhan proyek Anda."
        backgroundImage="https://sefasgroup.com/upload/blogs/blog_image_14122023_9588.jpeg"
      />

      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 sm:gap-10">
            {/* Filter: panel lipat di mobile, selalu terlihat di desktop */}
            <div className="lg:hidden">
              <details className="group rounded-xl border border-gray-200 bg-surface">
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  <span>
                    <i className="fas fa-filter mr-2 text-brand" />
                    Filter
                  </span>
                  <i className="fas fa-chevron-down text-xs transition-transform group-open:rotate-180" />
                </summary>
                <div className="border-t border-gray-200 px-4 py-4">
                  <EquipmentFilterForm
                    idPrefix="mobile"
                    search={search}
                    category={category}
                    status={status}
                    sort={sort}
                    categories={categories}
                  />
                </div>
              </details>
            </div>

            <aside className="hidden lg:block lg:w-60 shrink-0">
              <div className="bg-surface rounded-2xl p-4 sticky top-28">
                <h2 className="text-base font-bold text-ink mb-2.5">
                  <i className="fas fa-filter mr-2 text-brand" />
                  Filter
                </h2>
                <EquipmentFilterForm
                  idPrefix="desktop"
                  search={search}
                  category={category}
                  status={status}
                  sort={sort}
                  categories={categories}
                />
              </div>
            </aside>

            {/* Hasil */}
            <div className="flex-1">
              <p className="text-sm text-gray-500 mb-6" aria-live="polite">
                Menampilkan <span className="font-semibold text-ink">{result.total}</span> alat berat
              </p>

              {result.items.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                    {result.items.map((item) => (
                      <EquipmentCard key={item.id} item={item} />
                    ))}
                  </div>

                  <Pagination
                    page={result.page}
                    lastPage={result.lastPage}
                    basePath="/katalog-alat"
                    query={query}
                  />
                </>
              ) : (
                <div className="text-center py-12 sm:py-20">
                  <i className="fas fa-search text-5xl sm:text-6xl text-gray-300 mb-6" />
                  <h3 className="text-xl sm:text-2xl font-bold text-ink mb-2">
                    Tidak Ada Alat Ditemukan
                  </h3>
                  <p className="text-sm sm:text-base text-gray-500 mb-6">
                    Coba ubah filter atau kata kunci pencarian Anda.
                  </p>
                  <Link
                    href="/katalog-alat"
                    className="inline-flex items-center px-6 py-3 bg-brand text-ink font-semibold rounded-lg hover:bg-yellow-400 transition-colors"
                  >
                    <i className="fas fa-undo mr-2" />
                    Reset Filter
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <MobileActionBar actions={PUBLIC_ACTIONS} />
    </>
  )
}