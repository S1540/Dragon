const fs = require('node:fs/promises');
const sharp = require('sharp');
(async () => {
 const source = 'public/DMlogo.png';
 await sharp(source).resize(192, 192).png().toFile('src/app/icon.png');
 await sharp(source).resize(180, 180).png().toFile('src/app/apple-icon.png');
 const sizes = [16, 32, 48, 64, 256];
 const images = await Promise.all(sizes.map(size => sharp(source).resize(size, size).png().toBuffer()));
 const header = Buffer.alloc(6 + sizes.length * 16);
 header.writeUInt16LE(1, 2);
 header.writeUInt16LE(sizes.length, 4);
 let offset = header.length;
 sizes.forEach((size, index) => {
  const entry = 6 + index * 16;
  header[entry] = header[entry + 1] = size === 256 ? 0 : size;
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(images[index].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += images[index].length;
 });
 await fs.writeFile('src/app/favicon.ico', Buffer.concat([header, ...images]));
 console.log('DM icons exported: ICO 16/32/48/64/256, PNG 192, Apple 180');
})().catch(error => { console.error(error); process.exit(1); });
