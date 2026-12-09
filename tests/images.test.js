import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { categories } from '../src/app/categories.js';
import { heroImage } from '../src/features/Home/data.js';

test('configured hero, category and game images are local WebP files', async () => {
  const paths = [heroImage, ...categories.map((category) => category.image), ...categories.flatMap((category) => category.games.filter((game) => !game.imageFallback).map((game) => game.image))];
  assert.equal(paths.length, 7);
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) {
    assert.match(path, /^images\/[a-z0-9/-]+\.webp$/);
    const bytes = await readFile(new URL(`../public/${path}`, import.meta.url));
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  }
});
