'use client'

import Image, { type ImageProps } from 'next/image'
import { useState } from 'react'

import { LOCAL_IMAGE } from '@/lib/site'

type BlogImageProps = Omit<ImageProps, 'src'> & { src: string }

export function BlogImage({ src, alt, onError, ...props }: BlogImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src)

  return (
    <Image
      {...props}
      src={currentSrc}
      alt={alt}
      onError={(event) => {
        if (currentSrc !== LOCAL_IMAGE) setCurrentSrc(LOCAL_IMAGE)
        onError?.(event)
      }}
    />
  )
}
