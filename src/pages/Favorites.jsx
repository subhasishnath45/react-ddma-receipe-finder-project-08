/**
 * Favorites.jsx — Saved Recipes Page
 * ------------------------------------
 * Reads favorite IDs from localStorage, then fetches each recipe from the API.
 * Promise.all runs multiple fetchRecipeById calls in parallel for speed.
 *
 * Re-loads when favorites change (same tab or other tabs) via event listeners.
 */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container, Spinner, Alert, Button } from 'react-bootstrap';
import { fetchRecipeById } from '../api/recipes';
import { getFavorites } from '../utils/localFavorites';
import RecipeGrid from '../components/RecipeGrid';

export default function Favorites() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadFavorites = async () => {
      const favoriteIds = getFavorites();

      if (favoriteIds.length === 0) {
        setRecipes([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Fetch all favorited recipes concurrently
        const results = await Promise.all(
          favoriteIds.map((id) => fetchRecipeById(id))
        );
        setRecipes(results);
      } catch (err) {
        setError(err.message || 'Failed to load favorites');
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();

    const handleFavoritesChange = (e) => {
      if (e.key === 'rf_favorites_v1') {
        loadFavorites();
      }
    };

    window.addEventListener('storage', handleFavoritesChange);
    window.addEventListener('favorites-changed', loadFavorites);
    return () => {
      window.removeEventListener('storage', handleFavoritesChange);
      window.removeEventListener('favorites-changed', loadFavorites);
    };
  }, []);

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" role="status" className="spinner">
          <span className="visually-hidden">Loading favorites...</span>
        </Spinner>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4 text-3xl font-bold">My Favorites</h1>

      {error && (
        <Alert variant="danger" className="mb-4">
          <Alert.Heading>Error loading favorites</Alert.Heading>
          <p>{error}</p>
          <Button variant="primary" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </Alert>
      )}

      {!error && recipes.length === 0 && (
        <Alert variant="info" className="mb-4">
          <Alert.Heading>No favorites yet</Alert.Heading>
          <p>
            Browse recipes and tap the heart icon to save your favorites here.
          </p>
          <Button as={Link} to="/" variant="primary">
            Browse Recipes
          </Button>
        </Alert>
      )}

      {/* No pagination on favorites — typically a small list */}
      {!error && recipes.length > 0 && <RecipeGrid recipes={recipes} />}
    </Container>
  );
}
