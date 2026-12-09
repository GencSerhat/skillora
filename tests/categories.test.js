import assert from 'node:assert/strict';
import test from 'node:test';
import { categories } from '../src/app/categories.js';
import { getRoute } from '../src/app/routes.js';

test('category registry has unique identifiers and working routes', () => {
  assert.equal(new Set(categories.map(({ id }) => id)).size, categories.length);
  assert.equal(new Set(categories.map(({ path }) => path)).size, categories.length);
  for (const category of categories) {
    assert.equal(getRoute(category.path), category.path.slice(1));
    assert.ok(category.title && category.description && category.detail);
    assert.ok(Array.isArray(category.games));
  }
});
