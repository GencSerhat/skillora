import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';
import { mouseCategory, mouseGames } from '../src/features/Mouse/data.js';

test('mouse games have playable files and complete metadata', async () => {
  assert.equal(mouseCategory.games, mouseGames);
  assert.equal(mouseGames.length, 3);
  assert.equal(new Set(mouseGames.map((game) => game.id)).size, 3);
  for (const game of mouseGames) {
    assert.ok(game.title && game.description && game.level && game.age && game.skills);
    assert.match(game.file, /^games\/mouse\/[a-z0-9-]+\/index\.html$/);
    await access(new URL(`../public/${game.file}`, import.meta.url));
    const html = await readFile(new URL(`../public/${game.file}`, import.meta.url), 'utf8');
    assert.match(html, /<!doctype html>/i);
  }
  assert.equal(mouseGames.find((game) => game.id === 'chroma-studio').level, 'Serbest Tasarım');
});
