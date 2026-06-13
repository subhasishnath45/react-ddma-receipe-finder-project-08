/**
 * RecipeCard.jsx — Single Recipe Preview in the Grid
 * ----------------------------------------------------
 * Displays thumbnail, title, snippet, prep time, and favorite button.
 * Clicking the card navigates to /recipe/:id using useNavigate().
 *
 * Patterns demonstrated:
 *   - Lifting favorite action to FavoriteButton (composition)
 *   - stopPropagation so heart click doesn't trigger card navigation
 *   - Keyboard accessibility (Enter/Space) on the card
 */
import { useNavigate } from 'react-router-dom';
import { Card } from 'react-bootstrap';
import FavoriteButton from './FavoriteButton';
import '../styles/custom.scss';

export default function RecipeCard({ recipe }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/recipe/${recipe.id}`);
  };

  /** Shorten long text for card preview — keeps grid layout uniform */
  const truncateText = (text, maxLength = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <Card
      className="h-100 recipe-card cursor-pointer"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
      aria-label={`View recipe: ${recipe.name}`}
    >
      <Card.Img
        variant="top"
        src={recipe.image}
        alt={recipe.name || 'Recipe image'}
        loading="lazy"
        className="object-cover"
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="mb-0 text-lg font-semibold line-clamp-2">
            {recipe.name}
          </Card.Title>
          {/* Wrapper stops click from bubbling to the card */}
          <div onClick={(e) => e.stopPropagation()}>
            <FavoriteButton
              recipeId={recipe.id}
              className="ms-2 flex-shrink-0"
            />
          </div>
        </div>
        <Card.Text className="text-muted text-sm flex-grow-1">
          {truncateText(
            recipe.description ||
              recipe.instructions?.[0] ||
              'No description available'
          )}
        </Card.Text>
        <div className="mt-auto">
          <small className="text-muted">
            ⏱️ {recipe.prepTimeMinutes} min • 👥 {recipe.servings} servings
          </small>
        </div>
      </Card.Body>
    </Card>
  );
}
