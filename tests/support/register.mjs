/**
 * Lets Node load the site's TypeScript as the tests need it, with nothing
 * installed: Node strips the types itself, and this teaches it the two things
 * the bundler otherwise does: the "@/..." alias for src/, and imports written
 * without a file ending. Loaded by `npm test` (see package.json).
 *
 * Needs Node 22.15 or later (module.registerHooks).
 */
import { existsSync, statSync } from 'node:fs';
import { registerHooks } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '../..');
const ENDINGS = ['.ts', '.tsx', '/index.ts'];

function onDisk(base) {
  if (existsSync(base) && statSync(base).isFile()) return base;
  for (const ending of ENDINGS) if (existsSync(base + ending)) return base + ending;
  return null;
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    // Next's server entry has no file ending and the package no export map.
    if (specifier === 'next/server') return nextResolve('next/server.js', context);

    const parent = context.parentURL ?? '';
    let base = null;
    if (specifier.startsWith('@/')) {
      base = path.join(root, 'src', specifier.slice(2));
    } else if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      parent.startsWith('file:') &&
      !parent.includes('/node_modules/')
    ) {
      base = path.resolve(path.dirname(fileURLToPath(parent)), specifier);
    }
    const file = base && onDisk(base);
    if (file) return { url: pathToFileURL(file).href, shortCircuit: true };
    return nextResolve(specifier, context);
  },
});
