import assert from 'node:assert/strict';
import test from 'node:test';
import { getRoute, navigation } from '../src/app/routes.js';
import { mouseGames } from '../src/features/Mouse/data.js';
import { keyboardGames } from '../src/features/Keyboard/data.js';

test('empty hashes resolve to home', () => {
  assert.equal(getRoute(''), '/');
  assert.equal(getRoute('#'), '/');
  assert.equal(getRoute('#/'), '/');
});

test('all navigation links resolve to their routes', () => {
  for (const { path } of navigation) {
    assert.equal(getRoute(path), path.slice(1));
  }
});

test('game player route resolves and unknown routes do not', () => {
  assert.equal(getRoute('#/game'), '/game');
  assert.equal(getRoute('#/about'), '/about');
  assert.equal(getRoute('#/unknown'), null);
});

test('only registered game routes resolve', () => {
  for (const game of mouseGames) {
    assert.equal(getRoute(`#/game/mouse/${game.id}`), `/game/mouse/${game.id}`);
  }
  for (const game of keyboardGames) {
    assert.equal(getRoute(`#/game/keyboard/${game.id}`), `/game/keyboard/${game.id}`);
  }
  assert.equal(getRoute('#/game/mouse/unknown'), null);
  assert.equal(getRoute('#/game/keyboard/robo-planet'), null);
  assert.equal(getRoute('#/game/mouse/../robo-planet'), null);
});
