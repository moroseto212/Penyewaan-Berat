import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'

import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Halaman Tidak Ditemukan | AlatBerat',
  description: 'Halaman yang Anda cari tidak ditemukan di AlatBerat.',
  robots: { index: false, follow: false },
}

export default function GlobalNotFound() {
  return (
    <html lang="id" className={inter.className}>
      <body className="bg-white text-[#333333]">
        <header className="bg-ink h-20 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <Link href="/" className="text-2xl font-bold text-brand tracking-wide">
              AlatBerat
            </Link>
          </div>
        </header>
        <main className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4">
          <div className="text-center max-w-xl py-20">
            <p className="text-brand font-bold text-6xl sm:text-7xl mb-4">404</p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-ink mb-5">
              Halaman Tidak Ditemukan
            </h1>
            <div className="w-20 h-1 bg-brand mx-auto mb-6" />
            <p className="text-gray-600 mb-10">
              Halaman yang Anda cari tidak ada, sudah dipindahkan, atau mungkin salah ketik.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="inline-flex items-center justify-center px-8 py-3 bg-ink text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors"
              >
                Ke Beranda
              </Link>
              <Link
                href="/katalog-alat"
                className="inline-flex items-center justify-center px-8 py-3 bg-brand text-ink font-semibold rounded-lg hover:bg-yellow-400 transition-colors"
              >
                Lihat Katalog
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  )
}
