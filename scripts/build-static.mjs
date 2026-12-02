import { cp, mkdir, rm } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
await rm(output, { recursive: true, force: true });
await mkdir(output);
await cp(new URL('public/', root), output, { recursive: true });
await cp(new URL('index.html', root), new URL('index.html', output));
