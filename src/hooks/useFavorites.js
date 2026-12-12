import { useSyncExternalStore } from 'react';
import { products } from '../data/demoData';

const STORAGE_KEY = 'mam-nha-favorites-v1';
const listeners = new Set();

function read() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    // drop ids of dishes that no longer exist
    return Array.isArray(parsed) ? parsed.filter((id) => products.some((p) => p.id === id)) : [];
  } catch {
    // unreadable storage: start with no favourites
    return [];
  }
}

let favoriteIds = read();

export function toggleFavorite(productId) {
  favoriteIds = favoriteIds.includes(productId)
    ? favoriteIds.filter((id) => id !== productId)
    : [productId, ...favoriteIds];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
  } catch {
    /* storage blocked: favourites last for this visit only */
  }
  listeners.forEach((notify) => notify());
}

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

/** Saved dish ids, newest first. Every component using it re-renders on a toggle. */
export const useFavorites = () => useSyncExternalStore(subscribe, () => favoriteIds);
