const files = import.meta.glob('./portfolio/*/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
});

const toLabel = (folder) => folder.replace(/^\d+[\s._-]*/, '').trim();
const toTitle = (file) =>
  file
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/(^|\s)\w/g, (c) => c.toUpperCase());

const coverFiles = {
  '01 Branding': 'isec-office-wall.jpg',
  '02 Logos': 'ISEC.png',
  '03 Flyers': 'TechMinds-Cloud-Computing.jpg',
  '05 T-Shirts': 'ISEC-T-Shirt-Magenta.jpg',
};

const byFolder = new Map();

for (const [path, src] of Object.entries(files).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))) {
  const [, folder, file] = path.match(/\.\/portfolio\/([^/]+)\/(.+)$/);
  if (!byFolder.has(folder)) byFolder.set(folder, { id: folder, name: toLabel(folder), cover: null, items: [] });
  const category = byFolder.get(folder);
  if (/^cover\./i.test(file)) category.cover = src;
  else category.items.push({ src, file, title: toTitle(file), category: category.name, isMark: /\.png$/i.test(file) });
}

export const categories = [...byFolder.values()]
  .filter((c) => c.items.length)
  .map((c) => ({
    ...c,
    cover: c.items.find((item) => item.file === coverFiles[c.id])?.src ?? c.cover ?? c.items[0].src,
  }));

const longest = Math.max(0, ...categories.map((c) => c.items.length));
export const allWork = Array.from({ length: longest }, (_, i) => categories.map((c) => c.items[i]))
  .flat()
  .filter(Boolean);
