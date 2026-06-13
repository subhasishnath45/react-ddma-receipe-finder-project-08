/**
 * SearchBar.jsx — Debounced Search Input
 * ---------------------------------------
 * Controlled input: value lives in React state (query), updated onChange.
 * Debouncing (300ms) reduces API calls while the user is still typing.
 *
 * Parent receives results via onSearch(query) callback — "lifting state up"
 * so Home.jsx can decide whether to show all recipes or search results.
 *
 * Rules: minimum 2 characters before searching; empty query resets the list.
 */
import { useState, useEffect } from 'react';
import { Form, InputGroup, Button } from 'react-bootstrap';

export default function SearchBar({ onSearch, initialValue = '' }) {
  const [query, setQuery] = useState(initialValue);

  // Keep input in sync when URL query param changes (e.g. browser back button)
  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  useEffect(() => {
    if (query.length === 0) {
      onSearch('');
      return;
    }

    if (query.length < 2) {
      return;
    }

    // Debounce: wait 300ms after last keystroke before calling API
    const timer = setTimeout(() => {
      onSearch(query);
    }, 300);

    // Cleanup cancels pending timer if user types again quickly
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.length >= 2) {
      onSearch(query);
    }
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <Form onSubmit={handleSubmit} className="w-100">
      <InputGroup className="mb-3 flex-nowrap">
        <Form.Control
          type="text"
          placeholder='Search recipes like "bread", "pasta", "chicken"'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search recipes"
          className="w-100"
        />
        {query && (
          <Button
            variant="outline-secondary"
            onClick={handleClear}
            aria-label="Clear search"
          >
            ✕
          </Button>
        )}
        <Button
          type="submit"
          variant="primary"
          disabled={query.length < 2}
          aria-label="Search"
        >
          Search
        </Button>
      </InputGroup>
    </Form>
  );
}
