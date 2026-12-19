import { cp, mkdir, rm, stat } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const worker = resolve(root, 'apps/landing/.svelte-kit/cloudflare/_worker.js');
const docs = resolve(root, 'apps/docs/dist');
const destination = resolve(root, 'apps/landing/.svelte-kit/cloudflare/docs');

await stat(worker);
await stat(resolve(docs, 'index.html'));
await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
await cp(docs, destination, { recursive: true });

console.log(`Copied docs into ${destination}`);
