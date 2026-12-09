import { categories } from './categories.js';

export const navigation = [
  { path: '#/', label: 'Anasayfa' },
  ...categories.map(({ path, title }) => ({ path, label: title })),
  { path: '#/about', label: 'Hakkımızda' },
];

const routes = new Set(['/', ...categories.map(({ path }) => path.slice(1)), '/about', '/game']);

export function getRoute(hash) {
  const path = hash === '' || hash === '#' ? '/' : hash.slice(1);
  if (routes.has(path)) return path;
  const gamePath = /^\/game\/([^/]+)\/([^/]+)$/.exec(path);
  if (gamePath && categories.some((category) => category.id === gamePath[1] && category.games.some((game) => game.id === gamePath[2]))) return path;
  return null;
}
