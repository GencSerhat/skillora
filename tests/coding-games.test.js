import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';
import { codingCategory, codingGames } from '../src/features/Coding/data.js';

test('coding games have playable files and complete metadata', async () => {
  assert.equal(codingCategory.games, codingGames);
  assert.equal(new Set(codingGames.map((game) => game.id)).size, codingGames.length);
  for (const game of codingGames) {
    assert.ok(game.title && game.description && game.level && game.skills && game.image);
    assert.match(game.file, /^games\/coding\/[a-z0-9-]+\/index\.html$/);
    await access(new URL(`../public/${game.file}`, import.meta.url));
    const html = await readFile(new URL(`../public/${game.file}`, import.meta.url), 'utf8');
    assert.match(html, /<!doctype html>/i);
  }
});

test('new coding games have their own covers and player routes', async () => {
  const { getRoute } = await import('../src/app/routes.js');
  for (const id of ['kodilab', 'tuylu-yolcu']) {
    const game = codingGames.find((item) => item.id === id);
    assert.ok(game);
    assert.equal(game.image, `images/games/coding/${id}.png`);
    assert.equal(game.file, `games/coding/${id}/index.html`);
    assert.equal(getRoute(`#/game/coding/${id}`), `/game/coding/${id}`);
    assert.equal(game.age, undefined);
  }
});
