/**
 * FavoriteButton.jsx — Toggle Heart / Favorite State
 * ---------------------------------------------------
 * A reusable button used on RecipeCard and RecipeDetail.
 * Keeps local UI state in sync with localStorage and other tabs.
 *
 * Accessibility: aria-pressed tells screen readers if item is favorited.
 */
import { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import { isFavorite, addFavorite, removeFavorite } from '../utils/localFavorites';

export default function FavoriteButton({ recipeId, className = '' }) {
  const [favorited, setFavorited] = useState(() => isFavorite(recipeId));

  // Re-sync when recipeId changes or favorites update elsewhere
  useEffect(() => {
    setFavorited(isFavorite(recipeId));

    const syncFavoriteState = () => setFavorited(isFavorite(recipeId));

    const handleStorageChange = (e) => {
      if (e.key === 'rf_favorites_v1') {
        syncFavoriteState();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('favorites-changed', syncFavoriteState);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('favorites-changed', syncFavoriteState);
    };
  }, [recipeId]);

  const handleToggle = () => {
    if (favorited) {
      removeFavorite(recipeId);
    } else {
      addFavorite(recipeId);
    }
    setFavorited(!favorited);
  };

  return (
    <Button
      variant={favorited ? 'danger' : 'outline-danger'}
      size="sm"
      onClick={handleToggle}
      aria-pressed={favorited}
      aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
      className={className}
    >
      <span role="img" aria-hidden="true">
        {favorited ? '❤️' : '🤍'}
      </span>
    </Button>
  );
}
