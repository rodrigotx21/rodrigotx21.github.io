// npm run new project "My project" or npm run new stop "My new job"
import { access, writeFile } from 'node:fs/promises';

const [kind, ...words] = process.argv.slice(2);
const title = words.join(' ').trim();
const folders = { project: 'projects', stop: 'career' };
if (!folders[kind] || !title) {
  console.error('Use: npm run new project "My project" or npm run new stop "My new job"');
  process.exit(1);
}
const slug = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const file = `src/content/${folders[kind]}/${slug}.md`;
const card = `title: ${JSON.stringify(title)}\ndescription: "One or two sentences for the card and for search results."`;
const top = {
  project: `${card}\ntech: []\norder: 0\n# code: https://github.com/you/repo\n# live: https://example.com`,
  stop: `name: ${JSON.stringify(title)}\nkind: Work\nrole: "What you do there"\nwhen: "Month and year"\ncaption: "Short role"\norder: 50`,
}[kind];
try {
  await access(file);
  console.error(`${file} already exists.`);
  process.exit(1);
} catch {}
await writeFile(file, `---\n${top}\ndraft: true\n---\n\nStart writing here.\n`);
console.log(`Created ${file}`);
