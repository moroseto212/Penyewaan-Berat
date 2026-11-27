const LEGACY_HTML = /^\s*<(?:h[1-6]|p|ul|ol|li|strong|em|b|i|a|br|blockquote|div|span|code|pre)\b[\s>]/i

const ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

function escapeText(value: string) {
  return value.replace(/[&<>"']/g, (char) => ENTITIES[char])
}

function renderBlock(block: string) {
  const lines = block
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  if (lines.length === 0) return ''
  if (lines.length === 1 && /^##\s+/.test(lines[0])) {
    return `<h2>${escapeText(lines[0].replace(/^##\s+/, ''))}</h2>`
  }
  if (lines.every((line) => /^-\s+/.test(line))) {
    return `<ul>${lines
      .map((line) => `<li>${escapeText(line.replace(/^-\s+/, ''))}</li>`)
      .join('')}</ul>`
  }
  return `<p>${lines.map(escapeText).join('<br />')}</p>`
}

/** Teks biasa memakai `## Judul`, `- poin`, dan baris kosong untuk paragraf. */
function renderText(value: string) {
  return value
    .replace(/\r\n?/g, '\n')
    .split(/\n{2,}/)
    .map(renderBlock)
    .join('')
}

/**
 * Field body ditulis admin. Teks biasa di-escape sebelum dirender; HTML lama
 * masih diterima supaya konten yang belum dikonversi tidak langsung rusak.
 * Jangan pernah arahkan input pengguna (mis. pesan kontak) ke komponen ini.
 */
export function HtmlContent({ html, className = '' }: { html: string | null | undefined; className?: string }) {
  if (!html) return null

  const content = LEGACY_HTML.test(html) ? html : renderText(html)

  return (
    <div
      className={`prose-content text-gray-600 leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  )
}
