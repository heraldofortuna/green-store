/**
 * Convierte fuente (webp/jpg) a JPG 600×600 con la zapa centrada sobre blanco.
 * Uso: node scripts/build-product-image-override.mjs <src> <dest.jpg>
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const SIZE = 600
const MAX_CONTENT = 520

async function main() {
  const [src, dest] = process.argv.slice(2)
  if (!src || !dest) {
    console.error(
      'Uso: node scripts/build-product-image-override.mjs <origen> <destino.jpg>',
    )
    process.exit(1)
  }
  const absSrc = path.resolve(src)
  const absDest = path.resolve(dest)
  fs.mkdirSync(path.dirname(absDest), { recursive: true })

  const trimmed = await sharp(absSrc)
    .trim({ threshold: 18, background: '#ffffff' })
    .toBuffer({ resolveWithObject: true })

  const resized = await sharp(trimmed.data)
    .resize(MAX_CONTENT, MAX_CONTENT, { fit: 'inside' })
    .toBuffer({ resolveWithObject: true })

  const { width: w, height: h } = resized.info
  const padTop = Math.max(0, Math.floor((SIZE - h) / 2))
  const padLeft = Math.max(0, Math.floor((SIZE - w) / 2))
  const padBottom = Math.max(0, SIZE - h - padTop)
  const padRight = Math.max(0, SIZE - w - padLeft)

  await sharp(resized.data)
    .extend({
      top: padTop,
      bottom: padBottom,
      left: padLeft,
      right: padRight,
      background: { r: 255, g: 255, b: 255 },
    })
    .jpeg({ quality: 92 })
    .toFile(absDest)

  console.log('✓', absDest, `${w}×${h} → ${SIZE}×${SIZE}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})