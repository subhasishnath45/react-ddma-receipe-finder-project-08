/**
 * API Layer — recipes.js
 * ----------------------
 * Centralizes all HTTP calls to the DummyJSON Recipes API.
 * Keeping fetch logic in one file makes it easy to:
 *   - Swap the data source later (e.g. your own backend)
 *   - Reuse the same functions from multiple pages
 *   - Test API behavior in isolation
 *
 * DummyJSON docs: https://dummyjson.com/docs/recipes
 */
const BASE = 'https://dummyjson.com/recipes';

/**
 * Fetch a batch of recipes for the home page grid.
 * @param {number} limit - Max recipes to return (default 50)
 * @returns {Promise<{ recipes: Array, total: number, ... }>}
 */
export async function fetchAllRecipes(limit = 50) {
  const res = await fetch(`${BASE}?limit=${limit}`);

  // Always check res.ok — fetch does NOT throw on 404/500 errors
  if (!res.ok) throw new Error('Failed to fetch recipes');

  const json = await res.json();
  return json; // shape: { recipes: [...], total, skip, limit }
}

/**
 * Fetch one recipe by ID for the detail page.
 * @param {number|string} id - Recipe ID from the URL
 * @returns {Promise<Object>} Full recipe object (ingredients, instructions, etc.)
 */
export async function fetchRecipeById(id) {
  const res = await fetch(`${BASE}/${id}`);
  if (!res.ok) throw new Error('Failed to fetch recipe');
  return await res.json();
}

/**
 * Server-side search — DummyJSON filters recipes on their server.
 * @param {string} q - Search term (e.g. "pasta", "chicken")
 * @returns {Promise<{ recipes: Array }>}
 */
export async function searchRecipes(q) {
  // encodeURIComponent safely handles spaces and special characters in URLs
  const res = await fetch(`${BASE}/search?q=${encodeURIComponent(q)}`);
  if (!res.ok) throw new Error('Search failed');
  return await res.json();
}
