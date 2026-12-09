import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';
import { codingCategory, codingGames } from '../src/features/Coding/data.js';

test('coding games have playable files and complete metadata', async () => {
  assert.equal(codingCategory.games, codingGames);
  assert.equal(codingGames.length, 2);
  assert.equal(new Set(codingGames.map((game) => game.id)).size, 2);
  for (const game of codingGames) {
    assert.ok(game.title && game.description && game.level && game.age && game.skills && game.imageFallback);
    assert.match(game.file, /^games\/coding\/[a-z0-9-]+\/index\.html$/);
    await access(new URL(`../public/${game.file}`, import.meta.url));
    const html = await readFile(new URL(`../public/${game.file}`, import.meta.url), 'utf8');
    assert.match(html, /<!doctype html>/i);
  }
});
