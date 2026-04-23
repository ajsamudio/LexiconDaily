// Generates icon-192.png and icon-512.png in public/icons/
// Pure Node.js — no extra dependencies needed.
// Design: stone-950 background, amber "L" lettermark drawn via pixels.

const zlib = require("zlib")
const fs = require("fs")
const path = require("path")

const CRC_TABLE = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c
  }
  return t
})()

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) c = (c >>> 8) ^ CRC_TABLE[(c ^ buf[i]) & 0xff]
  return ((c ^ 0xffffffff) >>> 0)
}

function chunk(type, data) {
  const typeBytes = Buffer.from(type, "ascii")
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const crcInput = Buffer.concat([typeBytes, data])
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc32(crcInput))
  return Buffer.concat([len, typeBytes, data, crcBuf])
}

// Draws a rounded-rect background + a bold "L" lettermark
function makeIcon(size) {
  // Colors: stone-950 bg (#0C0A09), amber (#F59E0B)
  const bgR = 0x0c, bgG = 0x0a, bgB = 0x09
  const fgR = 0xf5, fgG = 0x9e, fgB = 0x0b

  const pixels = new Uint8Array(size * size * 3)

  // Fill bg
  for (let i = 0; i < size * size; i++) {
    pixels[i * 3] = bgR
    pixels[i * 3 + 1] = bgG
    pixels[i * 3 + 2] = bgB
  }

  function setPixel(x, y, r, g, b) {
    if (x < 0 || x >= size || y < 0 || y >= size) return
    const i = (y * size + x) * 3
    pixels[i] = r; pixels[i + 1] = g; pixels[i + 2] = b
  }

  // Draw "L" lettermark — scaled to icon size
  // Letter occupies middle 50% of the icon, centered
  const pad = Math.round(size * 0.22)
  const lw = size - pad * 2  // letter bounding box width
  const lh = size - pad * 2  // letter bounding box height
  const stroke = Math.max(2, Math.round(size * 0.12)) // stroke width

  // Vertical bar of L (left side)
  for (let y = pad; y < pad + lh; y++) {
    for (let x = pad; x < pad + stroke; x++) {
      setPixel(x, y, fgR, fgG, fgB)
    }
  }

  // Horizontal bar of L (bottom)
  for (let y = pad + lh - stroke; y < pad + lh; y++) {
    for (let x = pad; x < pad + lw; x++) {
      setPixel(x, y, fgR, fgG, fgB)
    }
  }

  // Build scanlines (filter byte 0 per row)
  const scanlines = Buffer.alloc(size * (1 + size * 3))
  for (let y = 0; y < size; y++) {
    scanlines[y * (1 + size * 3)] = 0
    for (let x = 0; x < size; x++) {
      const src = (y * size + x) * 3
      const dst = y * (1 + size * 3) + 1 + x * 3
      scanlines[dst] = pixels[src]
      scanlines[dst + 1] = pixels[src + 1]
      scanlines[dst + 2] = pixels[src + 2]
    }
  }

  const compressed = zlib.deflateSync(scanlines)

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8   // bit depth
  ihdr[9] = 2   // RGB
  ihdr[10] = 0  // compression
  ihdr[11] = 0  // filter
  ihdr[12] = 0  // interlace

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
  return Buffer.concat([sig, chunk("IHDR", ihdr), chunk("IDAT", compressed), chunk("IEND", Buffer.alloc(0))])
}

const outDir = path.join(__dirname, "..", "public", "icons")
fs.mkdirSync(outDir, { recursive: true })

for (const size of [192, 512]) {
  const buf = makeIcon(size)
  fs.writeFileSync(path.join(outDir, `icon-${size}.png`), buf)
  console.log(`✓ icon-${size}.png (${buf.length} bytes)`)
}
