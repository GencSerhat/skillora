import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { keyboardCategory, keyboardGames } from '../src/features/Keyboard/data.js';

test('keyboard games have their own files, labels and optional covers', async () => {
  assert.equal(keyboardCategory.games, keyboardGames);
  assert.equal(keyboardGames.length, 4);
  assert.equal(new Set(keyboardGames.map((game) => game.id)).size, 4);
  for (const game of keyboardGames) {
    assert.ok(game.title && game.description && game.level && game.image);
    assert.equal(game.file, `games/keyboard/${game.id}/index.html`);
    assert.equal(game.image, `images/games/keyboard/${game.id}.webp`);
    const html = await readFile(new URL(`../public/${game.file}`, import.meta.url), 'utf8');
    assert.match(html, /<!doctype html>/i);
  }
});
