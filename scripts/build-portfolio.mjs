import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { homePage, projectPage, route } from '../src/catalog-pages.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const readData = async name => JSON.parse(await readFile(join(root, 'public/data', name), 'utf8'));
const [projects, stories] = await Promise.all([readData('projects.json'), readData('game-stories.json')]);
await writeFile(join(root, 'index.html'), homePage(projects, stories));
for (const project of projects) {
  const target = join(root, 'public', route(project, stories), 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, projectPage(project, projects, stories));
}
console.log(`Rendered ${projects.length} project pages and the portfolio index.`);
