'use client'

import { useState } from 'react'

const MAX_SIZE = 5 * 1024 * 1024

export function FileInput({
  name,
  accept = 'image/jpeg,image/png,image/webp,image/avif',
  multiple,
  hint,
}: {
  name: string
  accept?: string
  multiple?: boolean
  hint?: string
}) {
  const [error, setError] = useState<string | null>(null)

  return (
    <div>
      <input
        type="file"
        id={name}
        name={name}
        accept={accept}
        multiple={multiple}
        onChange={(event) => {
          const picked = Array.from(event.currentTarget.files ?? [])
          const oversized = picked.find((file) => file.size > MAX_SIZE)
          if (oversized) {
            setError(`${oversized.name} melebihi batas 5MB.`)
            event.currentTarget.value = ''
          } else {
            setError(null)
          }
        }}
        className="block w-full min-h-11 text-sm text-gray-700 file:mr-3 file:min-h-11 file:px-4 file:rounded-lg file:border-0 file:bg-brand file:text-ink file:font-semibold file:cursor-pointer hover:file:bg-brand-dark"
      />
      {error ? (
        <p role="alert" className="text-xs text-red-600 mt-1">
          {error}
        </p>
      ) : (
        hint && <p className="text-xs text-gray-500 mt-1">{hint}</p>
      )}
    </div>
  )
}
