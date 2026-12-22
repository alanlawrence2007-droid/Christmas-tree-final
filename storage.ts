import type { Gift, Tree } from '../types';
const STORAGE_KEY = 'gifttree-demo-trees-v1';

export function readTrees(): Tree[] {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as Tree[]; }
  catch { return []; }
}
export function saveTrees(trees: Tree[]): void { localStorage.setItem(STORAGE_KEY, JSON.stringify(trees)); }
export function findTree(username: string): Tree | undefined { return readTrees().find(t => t.username.toLowerCase() === username.toLowerCase()); }
export function createTree(input: Omit<Tree, 'id' | 'gifts' | 'createdAt'>): Tree {
  const trees = readTrees();
  if (trees.some(t => t.username.toLowerCase() === input.username.toLowerCase())) throw new Error('That tree link is already taken. Try another username.');
  const tree: Tree = { ...input, id: crypto.randomUUID(), gifts: [], createdAt: new Date().toISOString() };
  saveTrees([...trees, tree]); return tree;
}
export function addGift(username: string, gift: Omit<Gift, 'id' | 'createdAt' | 'opened'>): Tree {
  const trees = readTrees(); const index = trees.findIndex(t => t.username.toLowerCase() === username.toLowerCase());
  if (index < 0) throw new Error('Tree not found.');
  const newGift: Gift = { ...gift, id: crypto.randomUUID(), createdAt: new Date().toISOString(), opened: false };
  trees[index] = { ...trees[index], gifts: [...trees[index].gifts, newGift] };
  saveTrees(trees); return trees[index];
}
export function markGiftOpened(username: string, giftId: string): Tree {
  const trees = readTrees(); const index = trees.findIndex(t => t.username.toLowerCase() === username.toLowerCase());
  if (index < 0) throw new Error('Tree not found.');
  trees[index] = { ...trees[index], gifts: trees[index].gifts.map(g => g.id === giftId ? { ...g, opened: true } : g) };
  saveTrees(trees); return trees[index];
}
