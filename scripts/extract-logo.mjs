import sharp from 'sharp';
const src = process.argv[2], out = process.argv[3];
const { data, info } = await sharp(src).extract({ left: 140, top: 230, width: 520, height: 310 }).raw().toBuffer({ resolveWithObject: true });
const rgba = Buffer.alloc(info.width * info.height * 4);
for (let i = 0, j = 0; i < data.length; i += info.channels, j += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2];
  const a = Math.max(0, Math.min(1, (g - 55) / 55));
  rgba[j] = r; rgba[j + 1] = g; rgba[j + 2] = b; rgba[j + 3] = Math.round(a * 255);
}
await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).trim().png().toFile(out);
console.log('ok');
