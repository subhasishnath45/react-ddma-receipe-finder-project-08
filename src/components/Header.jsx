/**
 * Header.jsx — Site Navigation
 * ------------------------------
 * Shared navbar visible on every route. Demonstrates:
 *   - React Router <Link> for SPA navigation (no full page reload)
 *   - React Bootstrap Navbar for responsive collapse on mobile
 *   - Listening to custom events to update favorite count in real time
 */
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { getFavorites } from '../utils/localFavorites';

export default function Header() {
  // Initialize count from localStorage on first render
  const [favoriteCount, setFavoriteCount] = useState(() => getFavorites().length);

  useEffect(() => {
    const updateCount = () => setFavoriteCount(getFavorites().length);

    // "storage" = other tabs; "favorites-changed" = same tab
    window.addEventListener('storage', updateCount);
    window.addEventListener('favorites-changed', updateCount);
    return () => {
      window.removeEventListener('storage', updateCount);
      window.removeEventListener('favorites-changed', updateCount);
    };
  }, []);

  return (
    <Navbar bg="primary" variant="dark" expand="lg" className="mb-4 shadow-sm">
      <Container>
        {/* as={Link} turns Bootstrap brand into a React Router link */}
        <Navbar.Brand as={Link} to="/" className="text-xl font-bold">
          🍳 Recipe Finder
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" className="text-white">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/favorites" className="text-white">
              Favorites {favoriteCount > 0 && `(${favoriteCount})`}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
