/**
 * App.jsx — Root Component & Router Setup
 * ----------------------------------------
 * This is the top-level React component. It wires together:
 *   1. React Router (client-side navigation without full page reloads)
 *   2. Global styles (Bootstrap, Tailwind, custom SCSS)
 *   3. Shared layout (Header) and page routes
 *
 * React Router v6 pattern:
 *   <Router> wraps the app
 *   <Routes> holds route definitions
 *   <Route path="..." element={...} /> maps URLs to page components
 */
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './tailwind.css';
import './styles/custom.scss';
import Header from './components/Header';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import RecipeDetail from './pages/RecipeDetail';

function App() {
  return (
    <Router>
      {/* min-h-screen ensures the page fills the viewport height */}
      <div className="min-h-screen bg-gray-50">
        {/* Header is shown on every page — a common "layout" pattern */}
        <Header />

        {/* Only ONE route's element renders at a time based on the URL */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
          {/* :id is a dynamic URL segment — e.g. /recipe/5 */}
          <Route path="/recipe/:id" element={<RecipeDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
