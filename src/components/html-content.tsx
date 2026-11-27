const LEGACY_HTML = /^\s*<(?:h[1-6]|p|ul|ol|li|strong|em|b|i|a|br|blockquote|div|span|code|pre)\b[\s>]/i
const HEADING_MAX = 60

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

function isImplicitHeading(text: string) {
  return text.length > 0 && text.length <= HEADING_MAX && !/^-\s+/.test(text) && !/\.$/.test(text)
}

function renderBlock(block: string) {
  const lines = block
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  if (lines.length === 0) return ''
  if (lines.length === 1) {
    const explicit = /^##\s+/.test(lines[0])
    const text = explicit ? lines[0].replace(/^##\s+/, '') : lines[0]
    if (explicit || isImplicitHeading(text)) {
      return `<h2>${escapeText(text)}</h2>`
    }
  }
  if (lines.every((line) => /^-\s+/.test(line))) {
    return `<ul>${lines
      .map((line) => `<li>${escapeText(line.replace(/^-\s+/, ''))}</li>`)
      .join('')}</ul>`
  }
  return `<p>${lines.map(escapeText).join('<br />')}</p>`
}

/** Baris judul pendek tidak memakai penanda; `## ` lama tetap diterima. */
function renderText(value: string) {
  return value
    .replace(/\r\n?/g, '\n')
    .split(/\n{2,}/)
    .map(renderBlock)
    .join('')
}

/**
 * Field body ditulis admin. Batas 60 karakter mencegah paragraf pendek
 * salah terbaca sebagai judul. Jangan arahkan input pengguna ke komponen ini.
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
