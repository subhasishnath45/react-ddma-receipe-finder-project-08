/**
 * RecipeGrid.jsx — Responsive Grid of Recipe Cards
 * -------------------------------------------------
 * Receives the full recipe list + current page number from the parent.
 * Slices the array client-side (10 items per page) — pagination logic
 * lives here for display, while PaginationControl handles page UI/URL.
 *
 * Bootstrap Row/Col provides responsive columns:
 *   xs=12 (1 col mobile), sm=6 (2 cols), md=4 (3 cols), lg=3 (4 cols)
 */
import { Row, Col, Alert } from 'react-bootstrap';
import RecipeCard from './RecipeCard';

const ITEMS_PER_PAGE = 10;

export default function RecipeGrid({ recipes = [], currentPage = 1 }) {
  if (!recipes || recipes.length === 0) {
    return (
      <Alert variant="info" className="text-center py-5">
        <Alert.Heading>No recipes found</Alert.Heading>
        <p>Try adjusting your search or browse our collection.</p>
      </Alert>
    );
  }

  // Client-side pagination: slice array based on current page (1-indexed)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedRecipes = recipes.slice(startIndex, endIndex);

  return (
    <Row className="g-4">
      {paginatedRecipes.map((recipe) => (
        <Col key={recipe.id} xs={12} sm={6} md={4} lg={3}>
          <RecipeCard recipe={recipe} />
        </Col>
      ))}
    </Row>
  );
}
