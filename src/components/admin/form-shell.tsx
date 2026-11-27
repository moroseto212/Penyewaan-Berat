import Link from 'next/link'
import type { ReactNode } from 'react'

import { Card } from './form-controls'
import { Flash } from './flash'
import { PageHeader } from './page-header'
import { SubmitButton } from './submit-button'
import { UnsavedGuard } from './unsaved-guard'

type Props = {
  title: string
  description: string
  backHref: string
  action: (form: FormData) => Promise<void>
  submitName?: 'store' | 'update'
  submitIcon?: string
  error?: string
  maxWidth?: string
  children: ReactNode
  /** Konten di luar form (mis. galeri gambar yang punya form hapus sendiri). */
  after?: ReactNode
}

/**
 * Kerangka form admin: flash error, header dengan tombol kembali, kartu form,
 * serta tombol simpan/batal. Server action dan isi form dikirim sebagai props
 * supaya halaman `create` dan `[id]/edit` tinggal berbeda pada nilai default.
 */
export function FormShell({
  title,
  description,
  backHref,
  action,
  submitName = 'store',
  submitIcon = 'fa-save',
  error,
  maxWidth = 'max-w-2xl',
  children,
  after,
}: Props) {
  return (
    <UnsavedGuard>
      <Flash error={error} />

      <PageHeader title={title} description={description} backHref={backHref} />

      <Card className={maxWidth}>
        <form action={action} className="space-y-5">
          {children}

          <div className="flex flex-col gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:items-center">
            <SubmitButton name={submitName} icon={submitIcon} className="w-full sm:w-auto" />
            <Link
              href={backHref}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-gray-100 px-6 py-2.5 font-medium text-gray-700 transition duration-200 hover:bg-gray-200 sm:w-auto"
            >
              Batal
            </Link>
          </div>
        </form>
      </Card>

      {after && <div className={`${maxWidth} mt-6`}>{after}</div>}
    </UnsavedGuard>
  )
}