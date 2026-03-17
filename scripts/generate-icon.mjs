import { promises as fs } from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const W = 128;
const H = 128;
const bg = [0, 0, 0, 0]; // transparent
const fg = [235, 235, 235, 255]; // near-white

const pixels = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) {
  pixels[i * 4 + 0] = bg[0];
  pixels[i * 4 + 1] = bg[1];
  pixels[i * 4 + 2] = bg[2];
  pixels[i * 4 + 3] = bg[3];
}

const setPx = (x, y, c = fg) => {
  if (x < 0 || x >= W || y < 0 || y >= H) return;
  const idx = (y * W + x) * 4;
  pixels[idx + 0] = c[0];
  pixels[idx + 1] = c[1];
  pixels[idx + 2] = c[2];
  pixels[idx + 3] = c[3];
};

const fillRect = (x0, y0, x1, y1, c = fg) => {
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      setPx(x, y, c);
    }
  }
};

const strokeRect = (x0, y0, x1, y1, t = 6, c = fg) => {
  fillRect(x0, y0, x1, y0 + t, c);
  fillRect(x0, y1 - t, x1, y1, c);
  fillRect(x0, y0, x0 + t, y1, c);
  fillRect(x1 - t, y0, x1, y1, c);
};

// Monitor frame
strokeRect(16, 28, 112, 92, 6);
// Base line
fillRect(32, 96, 96, 102);
// Cursor corner
fillRect(92, 88, 112, 94);
fillRect(106, 88, 112, 112);
fillRect(106, 106, 112, 112);

// Pixel-font 'abc'
// a
fillRect(38, 54, 42, 70);
fillRect(42, 50, 54, 54);
fillRect(54, 54, 58, 70);
fillRect(42, 62, 54, 66);
fillRect(42, 70, 58, 74);
// b
fillRect(62, 46, 66, 74);
fillRect(66, 50, 76, 54);
fillRect(76, 54, 80, 62);
fillRect(66, 62, 76, 66);
fillRect(76, 66, 80, 74);
fillRect(66, 70, 76, 74);
// c
fillRect(86, 50, 100, 54);
fillRect(82, 54, 86, 70);
fillRect(86, 70, 100, 74);

const makeCrcTable = () => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[n] = c >>> 0;
  }
  return table;
};

const CRC_TABLE = makeCrcTable();
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
};

const u32be = (n) => {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n >>> 0, 0);
  return b;
};

const chunk = (type, data) => {
  const t = Buffer.from(type, 'ascii');
  const len = u32be(data.length);
  const crc = u32be(crc32(Buffer.concat([t, data])));
  return Buffer.concat([len, t, data, crc]);
};

// PNG raw scanlines (filter 0)
const stride = W * 4;
const raw = Buffer.alloc((stride + 1) * H);
for (let y = 0; y < H; y++) {
  raw[y * (stride + 1)] = 0;
  pixels.copy(raw, y * (stride + 1) + 1, y * stride, y * stride + stride);
}

const idat = zlib.deflateSync(raw, { level: 9 });
const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr.writeUInt8(8, 8);  // bit depth
ihdr.writeUInt8(6, 9);  // color type RGBA
ihdr.writeUInt8(0, 10); // compression
ihdr.writeUInt8(0, 11); // filter
ihdr.writeUInt8(0, 12); // interlace

const png = Buffer.concat([
  signature,
  chunk('IHDR', ihdr),
  chunk('IDAT', idat),
  chunk('IEND', Buffer.alloc(0))
]);

const outPath = path.resolve(process.cwd(), 'resources', 'lalal-icon.png');
await fs.mkdir(path.dirname(outPath), { recursive: true });
await fs.writeFile(outPath, png);
process.stdout.write(`Wrote ${outPath}\n`);

