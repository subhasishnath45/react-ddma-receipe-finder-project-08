/**
 * localFavorites.js — Favorites Utility (localStorage)
 * ----------------------------------------------------
 * Plain functions (not React) for reading/writing favorite recipe IDs.
 * We store only IDs (numbers), not full recipe objects, to keep storage small.
 *
 * Key design choices:
 *   - Versioned key "rf_favorites_v1" allows future migrations
 *   - CustomEvent "favorites-changed" notifies same-tab components
 *     (the "storage" event only fires in OTHER tabs)
 */
const STORAGE_KEY = 'rf_favorites_v1';

/** Notify React components in the same tab that favorites changed. */
function notifyFavoritesChanged() {
  window.dispatchEvent(new CustomEvent('favorites-changed'));
}

/** @returns {number[]} Array of favorited recipe IDs */
export function getFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

/**
 * Add a recipe to favorites (no-op if already favorited).
 * @param {Object|number} recipe - Full recipe object or just the ID
 */
export function addFavorite(recipe) {
  try {
    const favorites = getFavorites();
    const id = typeof recipe === 'number' ? recipe : recipe.id;
    if (!favorites.includes(id)) {
      favorites.push(id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
      notifyFavoritesChanged();
    }
  } catch (e) {
    console.error('Failed to add favorite:', e);
  }
}

/** Remove a recipe ID from favorites. */
export function removeFavorite(id) {
  try {
    const favorites = getFavorites();
    const filtered = favorites.filter((favId) => favId !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    notifyFavoritesChanged();
  } catch (e) {
    console.error('Failed to remove favorite:', e);
  }
}

/** @returns {boolean} True if the given recipe ID is in favorites */
export function isFavorite(id) {
  try {
    const favorites = getFavorites();
    return favorites.includes(id);
  } catch (e) {
    return false;
  }
}
