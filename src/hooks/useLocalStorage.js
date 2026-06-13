/**
 * useLocalStorage — Persist React State in the Browser
 * -----------------------------------------------------
 * localStorage survives page refreshes (unlike useState alone).
 * This hook mirrors useState but reads/writes JSON to localStorage.
 *
 * Cross-tab sync: the browser fires a "storage" event when another tab
 * changes the same key — we listen for that to keep UI in sync.
 *
 * Usage:
 *   const [theme, setTheme] = useLocalStorage('theme', 'light');
 */
import { useState, useEffect } from 'react';

export default function useLocalStorage(key, initialValue) {
  // Lazy initializer — runs once on mount, reads saved value if present
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initialValue;
    } catch (e) {
      return initialValue;
    }
  });

  // Persist to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  }, [key, state]);

  // Listen for changes from other browser tabs
  useEffect(() => {
    function onStorage(e) {
      if (e.key === key) {
        try {
          setState(e.newValue ? JSON.parse(e.newValue) : null);
        } catch (err) {
          console.error('Failed to parse localStorage value:', err);
        }
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key]);

  return [state, setState];
}
