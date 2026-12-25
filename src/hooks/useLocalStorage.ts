import { useCallback, useEffect, useRef, useState } from 'react';

function read<T>(key: string, fallback: T): T {
  try {
    const item = window.localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : fallback;
  } catch (error) {
    console.warn(`Could not read "${key}":`, error);
    return fallback;
  }
}

/** State that survives a restart and follows changes made in other tabs. */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [stored, setStored] = useState<T>(() => read(key, initialValue));
  // The latest value, so several changes in one tick build on each other.
  const latest = useRef(stored);
  const initial = useRef(initialValue);

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    const next = value instanceof Function ? value(latest.current) : value;
    latest.current = next;
    setStored(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch (error) {
      console.warn(`Could not save "${key}":`, error);
    }
  }, [key]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== key && e.key !== null) return;
      latest.current = read(key, initial.current);
      setStored(latest.current);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key]);

  return [stored, setValue];
}
