import { useCallback, useSyncExternalStore } from 'react';

export const FAVORITE_TOOLS_STORAGE_KEY = 'ahadex_favorite_tools_v1';
const FAVORITES_CHANGE_EVENT = 'ahadex:favorites-updated';
const EMPTY_FAVORITES: string[] = [];

let cachedRaw: string | null | undefined;
let cachedList: string[] = EMPTY_FAVORITES;

function normalizeToolPath(path: string): string {
  if (!path || path === '/') return '/';
  return `/${path.replace(/^\/+|\/+$/g, '')}/`;
}

function parseFavoritePaths(raw: string | null): string[] {
  if (!raw) return EMPTY_FAVORITES;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_FAVORITES;
    const unique: string[] = [];
    for (const item of parsed) {
      if (typeof item === 'string' && item.trim()) {
        const normalized = normalizeToolPath(item);
        if (!unique.includes(normalized)) {
          unique.push(normalized);
        }
      }
    }
    return unique;
  } catch {
    return EMPTY_FAVORITES;
  }
}

export function readFavoriteToolPaths(): string[] {
  if (typeof window === 'undefined') return EMPTY_FAVORITES;
  try {
    const raw = window.localStorage.getItem(FAVORITE_TOOLS_STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedList;
    }
    cachedRaw = raw;
    cachedList = parseFavoritePaths(raw);
    return cachedList;
  } catch {
    return EMPTY_FAVORITES;
  }
}

function getServerFavoritePaths(): string[] {
  return EMPTY_FAVORITES;
}

function subscribeFavorites(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === FAVORITE_TOOLS_STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener(FAVORITES_CHANGE_EVENT, onStoreChange);
  window.addEventListener('storage', handleStorage);
  return () => {
    window.removeEventListener(FAVORITES_CHANGE_EVENT, onStoreChange);
    window.removeEventListener('storage', handleStorage);
  };
}

export function writeFavoriteToolPaths(paths: readonly string[]): string[] {
  const unique: string[] = [];
  for (const item of paths) {
    const normalized = normalizeToolPath(item);
    if (!unique.includes(normalized)) {
      unique.push(normalized);
    }
  }
  const serialized = JSON.stringify(unique);
  cachedRaw = serialized;
  cachedList = unique;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(FAVORITE_TOOLS_STORAGE_KEY, serialized);
      window.dispatchEvent(new CustomEvent<string[]>(FAVORITES_CHANGE_EVENT, { detail: unique }));
    } catch {
      // Ignore storage quota or private-mode restriction
    }
  }
  return unique;
}

export function toggleFavoritePathList(
  current: readonly string[],
  targetPath: string,
): { nextFavorites: string[]; isFavorite: boolean } {
  const normalized = normalizeToolPath(targetPath);
  const exists = current.includes(normalized);
  const nextFavorites = exists ? current.filter((p) => p !== normalized) : [normalized, ...current];
  return { nextFavorites, isFavorite: !exists };
}

export function sortRoutesWithFavorites<T extends { path: string }>(
  routes: readonly T[],
  favorites: readonly string[],
): T[] {
  if (favorites.length === 0) {
    return [...routes];
  }
  const favoriteOrder = new Map<string, number>();
  favorites.forEach((favPath, index) => {
    favoriteOrder.set(normalizeToolPath(favPath), index);
  });

  const pinned: T[] = [];
  const rest: T[] = [];
  for (const route of routes) {
    if (favoriteOrder.has(normalizeToolPath(route.path))) {
      pinned.push(route);
    } else {
      rest.push(route);
    }
  }

  pinned.sort(
    (a, b) =>
      (favoriteOrder.get(normalizeToolPath(a.path)) ?? 0) -
      (favoriteOrder.get(normalizeToolPath(b.path)) ?? 0),
  );

  return [...pinned, ...rest];
}

export function useFavoriteTools() {
  const favorites = useSyncExternalStore(
    subscribeFavorites,
    readFavoriteToolPaths,
    getServerFavoritePaths,
  );

  const isFavorite = useCallback(
    (path: string) => favorites.includes(normalizeToolPath(path)),
    [favorites],
  );

  const toggleFavorite = useCallback((path: string) => {
    const latest = readFavoriteToolPaths();
    const { nextFavorites } = toggleFavoritePathList(latest, path);
    writeFavoriteToolPaths(nextFavorites);
  }, []);

  return {
    favorites,
    isFavorite,
    toggleFavorite,
  };
}
