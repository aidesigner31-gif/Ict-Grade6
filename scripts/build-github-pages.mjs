import { cp, readFile, readdir, unlink } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const root = new URL('../', import.meta.url);
execFileSync('npm', ['run', 'build', '--', '--mode', 'github-pages'], { cwd: root, stdio: 'inherit' });

const directory = (path) => new URL(path, root);
const html = await readFile(directory('dist/index.html'), 'utf8');
const assets = await readdir(directory('dist/pages-assets/'));
const bundle = /^index-[A-Za-z0-9_-]+\.(?:js|css)$/;
if (!assets.length || assets.some((name) => !bundle.test(name)) || !html.includes('/Ict-Grade6/pages-assets/')) {
  throw new Error('Unexpected Pages build output. Review the asset list before publishing.');
}

// The Pages source is main at /(root). Keep generated bundles separate from source code.
await cp(directory('dist/pages-assets/'), directory('pages-assets/'), { recursive: true });
await cp(directory('dist/index.html'), directory('index.html'));

// الصوتيات وملفات public التانية: dist/audio → audio/ في جذر النشر
if (existsSync(directory('dist/audio'))) {
  await cp(directory('dist/audio'), directory('audio'), { recursive: true });
}
for (const name of await readdir(directory('pages-assets/'))) {
  if (bundle.test(name) && !assets.includes(name)) {
    await unlink(new URL(name, directory('pages-assets/')));
  }
}
