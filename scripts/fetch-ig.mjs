/**
 * One-shot downloader for the Instagram source imagery listed in ig-urls.json.
 *
 * The CDN links are signed and expire within days, so this is not a build step --
 * run it once, and the files it drops into assets-raw/ become the artefact.
 *
 *   node scripts/fetch-ig.mjs
 *
 * Note: URLs whose path ends .heic are still delivered as JPEG (the `stp=dst-jpg`
 * directive tells the CDN to transcode), so everything is written as .jpg and the
 * magic bytes are checked to prove it.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const OUT = join(HERE, '..', 'assets-raw')
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'

/** JPEG starts FF D8 FF; PNG starts 89 50 4E 47. Anything else means we got an error page. */
function sniff(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg'
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'png'
  return null
}

/** Pull the pixel dimensions out of a JPEG's SOFn marker so we know what we're working with. */
function jpegSize(buf) {
  let i = 2
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue }
    const marker = buf[i + 1]
    // SOF0-SOF15, excluding the non-frame markers DHT (c4), JPGA (c8) and DAC (cc)
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) }
    }
    i += 2 + buf.readUInt16BE(i + 2)
  }
  return null
}

const { assets } = JSON.parse(
  await import('node:fs/promises').then((fs) => fs.readFile(join(HERE, 'ig-urls.json'), 'utf8'))
)

await mkdir(OUT, { recursive: true })

let ok = 0
const failed = []

for (const asset of assets) {
  const file = `${asset.name}.jpg`
  try {
    const res = await fetch(asset.url, { headers: { 'user-agent': UA } })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)

    const buf = Buffer.from(await res.arrayBuffer())
    const kind = sniff(buf)
    if (!kind) throw new Error('response was not an image')

    await writeFile(join(OUT, file), buf)
    const dim = kind === 'jpg' ? jpegSize(buf) : null
    console.log(
      `  ok   ${file.padEnd(18)} ${dim ? `${dim.w}x${dim.h}`.padEnd(10) : ''.padEnd(10)} ${(buf.length / 1024).toFixed(0)} KB`
    )
    ok++
  } catch (err) {
    console.log(`  FAIL ${file.padEnd(18)} ${err.message}`)
    failed.push(asset.name)
  }
}

console.log(`\n${ok}/${assets.length} downloaded into assets-raw/`)
if (failed.length) {
  console.log(
    `failed: ${failed.join(', ')}\n` +
      `Signed URLs expire -- re-capture them from https://www.instagram.com/nailedbyb.gh/ and rerun.`
  )
  process.exitCode = 1
}
