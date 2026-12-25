// A ZIP archive, as much of the format as an EPUB needs: entries deflated or stored, one fixed timestamp, so the
// same sources give the same bytes.
import { crc32, deflateRawSync } from 'node:zlib'

/** entries: [{ name, data, store }], written in the order given; date is "YYYY-MM-DD". */
export function zip(entries, date) {
  const [y, m, d] = date.split('-').map(Number)
  const dosDate = ((y - 1980) << 9) | (m << 5) | d
  const files = []
  const directory = []
  let offset = 0
  for (const { name, data, store } of entries) {
    const raw = Buffer.from(data)
    const body = store ? raw : deflateRawSync(raw, { level: 9 })
    const path = Buffer.from(name)
    // the fields the local header and the directory entry share: version, flags (UTF-8 names), method, time, date,
    // crc, sizes, name length, extra length
    const common = Buffer.alloc(26)
    common.writeUInt16LE(20, 0)
    common.writeUInt16LE(/^[\x20-\x7e]*$/.test(name) ? 0 : 0x800, 2)
    common.writeUInt16LE(store ? 0 : 8, 4)
    common.writeUInt16LE(0, 6)
    common.writeUInt16LE(dosDate, 8)
    common.writeUInt32LE(crc32(raw), 10)
    common.writeUInt32LE(body.length, 14)
    common.writeUInt32LE(raw.length, 18)
    common.writeUInt16LE(path.length, 22)
    files.push(Buffer.from('PK\x03\x04', 'latin1'), common, path, body)
    const tail = Buffer.alloc(14)
    tail.writeUInt32LE(offset, 10)
    directory.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), common, tail, path)
    offset += 4 + common.length + path.length + body.length
  }
  const dir = Buffer.concat(directory)
  const end = Buffer.alloc(22)
  end.write('PK\x05\x06', 0, 'latin1')
  end.writeUInt16LE(entries.length, 8)
  end.writeUInt16LE(entries.length, 10)
  end.writeUInt32LE(dir.length, 12)
  end.writeUInt32LE(offset, 16)
  return Buffer.concat([...files, dir, end])
}
