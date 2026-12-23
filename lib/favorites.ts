"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const fallback = new Map<string, string>();

export function useFavorites(key = "effectary-favorites") {
  const eventName = key + "-changed";
  const snapshot = useCallback(() => {
    try { return localStorage.getItem(key) ?? "[]"; }
    catch { return fallback.get(key) ?? "[]"; }
  }, [key]);
  const subscribe = useCallback((listener: () => void) => {
    window.addEventListener("storage", listener);
    window.addEventListener(eventName, listener);
    return () => {
      window.removeEventListener("storage", listener);
      window.removeEventListener(eventName, listener);
    };
  }, [eventName]);
  const value = useSyncExternalStore(subscribe, snapshot, () => "[]");
  const favorites = useMemo<string[]>(() => {
    try {
      const parsed: unknown = JSON.parse(value);
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
    } catch { return []; }
  }, [value]);

  function toggleFavorite(id: string) {
    const next = JSON.stringify(favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id]);
    fallback.set(key, next);
    try { localStorage.setItem(key, next); } catch { /* Keep session favorites when storage is unavailable. */ }
    window.dispatchEvent(new Event(eventName));
  }

  return { favorites, toggleFavorite };
}
