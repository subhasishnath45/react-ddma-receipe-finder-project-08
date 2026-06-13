/**
 * RecipeDetail.jsx — Single Recipe Detail Page
 * ---------------------------------------------
 * Route: /recipe/:id — useParams() reads the :id segment from the URL.
 * useFetch re-runs when id changes (user navigates to a different recipe).
 *
 * Demonstrates conditional rendering: loading spinner → error → content.
 */
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Spinner,
  Alert,
  Button,
  Card,
  ListGroup,
  Badge,
} from 'react-bootstrap';
import { fetchRecipeById } from '../api/recipes';
import useFetch from '../hooks/useFetch';
import FavoriteButton from '../components/FavoriteButton';

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: recipe,
    loading,
    error,
    refetch,
  } = useFetch(() => fetchRecipeById(id), [id]);

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" role="status" className="spinner">
          <span className="visually-hidden">Loading recipe...</span>
        </Spinner>
      </Container>
    );
  }

  if (error || !recipe) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Error loading recipe</Alert.Heading>
          <p>{error || 'Recipe not found'}</p>
          <div className="d-flex gap-2">
            <Button variant="primary" onClick={refetch}>
              Retry
            </Button>
            <Button variant="secondary" onClick={() => navigate('/')}>
              Back to Home
            </Button>
          </div>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Button
        variant="outline-secondary"
        onClick={() => navigate(-1)}
        className="mb-4"
        aria-label="Go back"
      >
        ← Back
      </Button>

      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <h1 className="text-3xl font-bold mb-0">{recipe.name}</h1>
          <FavoriteButton recipeId={recipe.id} />
        </div>

        <div className="d-flex flex-wrap gap-3 mb-3">
          <Badge bg="info">⏱️ {recipe.prepTimeMinutes} min prep</Badge>
          {recipe.cookTimeMinutes && (
            <Badge bg="info">🔥 {recipe.cookTimeMinutes} min cook</Badge>
          )}
          <Badge bg="info">👥 {recipe.servings} servings</Badge>
          {recipe.cuisine && <Badge bg="secondary">{recipe.cuisine}</Badge>}
          {recipe.difficulty && (
            <Badge bg={recipe.difficulty === 'Easy' ? 'success' : 'warning'}>
              {recipe.difficulty}
            </Badge>
          )}
        </div>
      </div>

      {recipe.image && (
        <Card className="mb-4">
          <Card.Img
            variant="top"
            src={recipe.image}
            alt={recipe.name}
            style={{ maxHeight: '400px', objectFit: 'cover' }}
          />
        </Card>
      )}

      <div className="row g-4">
        <div className="col-md-6">
          <Card>
            <Card.Header as="h3">Ingredients</Card.Header>
            <Card.Body>
              <ListGroup variant="flush">
                {recipe.ingredients && recipe.ingredients.length > 0 ? (
                  recipe.ingredients.map((ingredient, index) => (
                    <ListGroup.Item key={index}>{ingredient}</ListGroup.Item>
                  ))
                ) : (
                  <ListGroup.Item>No ingredients listed</ListGroup.Item>
                )}
              </ListGroup>
            </Card.Body>
          </Card>
        </div>

        <div className="col-md-6">
          <Card>
            <Card.Header as="h3">Instructions</Card.Header>
            <Card.Body>
              {recipe.instructions && recipe.instructions.length > 0 ? (
                <ol className="mb-0">
                  {recipe.instructions.map((instruction, index) => (
                    <li key={index} className="mb-2">
                      {instruction}
                    </li>
                  ))}
                </ol>
              ) : (
                <p>No instructions available</p>
              )}
            </Card.Body>
          </Card>
        </div>
      </div>

      {(recipe.tags || recipe.mealType) && (
        <Card className="mt-4">
          <Card.Body>
            <h4 className="mb-3">Tags</h4>
            <div className="d-flex flex-wrap gap-2">
              {recipe.tags?.map((tag, index) => (
                <Badge key={index} bg="primary">
                  {tag}
                </Badge>
              ))}
              {recipe.mealType && (
                <Badge bg="success">{recipe.mealType.join(', ')}</Badge>
              )}
            </div>
          </Card.Body>
        </Card>
      )}

      {recipe.description && (
        <Card className="mt-4">
          <Card.Body>
            <h4>Description</h4>
            <p className="mb-0">{recipe.description}</p>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
}
