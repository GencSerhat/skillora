import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { categories } from '../src/app/categories.js';
import { heroImage } from '../src/features/Home/data.js';

test('configured hero, category and game images are local WebP or PNG files', async () => {
  const paths = [heroImage, ...categories.map((category) => category.image), ...categories.flatMap((category) => category.games.map((game) => game.image))];
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) {
    assert.match(path, /^images\/[a-z0-9/-]+\.(webp|png)$/);
    const bytes = await readFile(new URL(`../public/${path}`, import.meta.url));
    if (path.endsWith('.png')) {
      assert.deepEqual(bytes.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    } else {
      assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    }
  }
});
