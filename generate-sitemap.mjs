
import fs from 'fs';
import path from 'path';

// This is a workaround to import the posts array from a .ts file into a .mjs script.
// We read the file, remove the React-specific parts, and use a regex to extract the posts data.
const postsTsContent = fs.readFileSync(path.resolve('./pages/posts/index.ts'), 'utf8');

// Simplified extraction using regex, assuming the structure is consistent.
const slugsMatch = postsTsContent.match(/slug: '([^']*)'/g);
if (!slugsMatch) {
  throw new Error("Could not find slugs in posts index.ts");
}
let slugs = slugsMatch.map(s => s.match(/slug: '([^']*)'/)[1]);
slugs = [...new Set(slugs)]; // Remove duplicates

const baseUrl = 'https://pgkhiszpania.com';

const staticPages = [
  '/',
  '/informacje-prawne',
  '/nota-prawna',
  '/polityka-prywatnosci',
  '/rodo',
  '/blog'
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticPages.map(page => `
  <url>
    <loc>${baseUrl}${page}</loc>
  </url>`).join('')}
  ${slugs.map(slug => `
  <url>
    <loc>${baseUrl}/blog/${slug}</loc>
  </url>`).join('')}
</urlset>`;

fs.writeFileSync(path.resolve('./sitemap.xml'), sitemap);

console.log('Sitemap generated successfully!');
