/**
 * Home.jsx — Main Recipe Listing Page
 * --------------------------------------
 * Orchestrates search, pagination, and data fetching for the "/" route.
 *
 * Data flow:
 *   1. useFetch loads 50 recipes once on mount
 *   2. SearchBar calls handleSearch → updates searchQuery state
 *   3. When searchQuery >= 2 chars, searchRecipes() hits the API
 *   4. useMemo picks either allRecipes or search results for the grid
 *   5. URL query params (?q= & ?page=) sync with search + pagination
 *
 * Key React concepts: useState, useEffect, useMemo, useSearchParams, custom hooks
 */
import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Spinner, Alert, Button } from 'react-bootstrap';
import { fetchAllRecipes, searchRecipes } from '../api/recipes';
import useFetch from '../hooks/useFetch';
import SearchBar from '../components/SearchBar';
import RecipeGrid from '../components/RecipeGrid';
import PaginationControl from '../components/PaginationControl';

const ITEMS_PER_PAGE = 10;

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [allRecipes, setAllRecipes] = useState([]);
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  // Initial load: fetch all recipes (cached in allRecipes state)
  const {
    data: allRecipesData,
    loading: loadingAll,
    error: errorAll,
    refetch: refetchAll,
  } = useFetch(() => fetchAllRecipes(50), []);

  const shouldSearch = searchQuery && searchQuery.length >= 2;
  const [searchData, setSearchData] = useState(null);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [errorSearch, setErrorSearch] = useState(null);

  // Separate search fetch — triggered when searchQuery changes
  useEffect(() => {
    if (shouldSearch) {
      setLoadingSearch(true);
      setErrorSearch(null);
      searchRecipes(searchQuery)
        .then((data) => {
          setSearchData(data);
          setLoadingSearch(false);
        })
        .catch((err) => {
          setErrorSearch(err.message || 'Search failed');
          setLoadingSearch(false);
        });
    } else {
      setSearchData(null);
      setErrorSearch(null);
    }
  }, [searchQuery, shouldSearch]);

  const refetchSearch = () => {
    if (shouldSearch) {
      setLoadingSearch(true);
      searchRecipes(searchQuery)
        .then((data) => {
          setSearchData(data);
          setLoadingSearch(false);
        })
        .catch((err) => {
          setErrorSearch(err.message || 'Search failed');
          setLoadingSearch(false);
        });
    }
  };

  // Copy API response into local state once loaded
  useEffect(() => {
    if (allRecipesData?.recipes) {
      setAllRecipes(allRecipesData.recipes);
    }
  }, [allRecipesData]);

  // Sync search query to URL (?q=...) and reset page when search changes
  useEffect(() => {
    const currentQuery = searchParams.get('q') || '';
    if (currentQuery === searchQuery) {
      return;
    }

    const params = new URLSearchParams(searchParams);
    if (searchQuery) {
      params.set('q', searchQuery);
      params.delete('page');
    } else {
      params.delete('q');
    }
    setSearchParams(params, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  // Choose data source: search results OR full recipe list
  const displayRecipes = useMemo(() => {
    if (shouldSearch && searchData?.recipes) {
      return searchData.recipes;
    }
    return allRecipes;
  }, [shouldSearch, searchData, allRecipes]);

  const loading = loadingAll || (shouldSearch && loadingSearch);
  const error = errorAll || errorSearch;
  const refetch = shouldSearch ? refetchSearch : refetchAll;

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const totalPages = Math.ceil(displayRecipes.length / ITEMS_PER_PAGE);
  const validPage = Math.min(currentPage, Math.max(1, totalPages || 1));

  if (loading && displayRecipes.length === 0) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" role="status" className="spinner">
          <span className="visually-hidden">Loading recipes...</span>
        </Spinner>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4 text-3xl font-bold">Recipe Collection</h1>

      <SearchBar onSearch={handleSearch} initialValue={searchQuery} />

      {error && (
        <Alert variant="danger" className="mb-4">
          <Alert.Heading>Error loading recipes</Alert.Heading>
          <p>{error}</p>
          <Button variant="primary" onClick={refetch}>
            Retry
          </Button>
        </Alert>
      )}

      {!loading && searchQuery && displayRecipes.length === 0 && (
        <Alert variant="info" className="mb-4">
          <Alert.Heading>No recipes found</Alert.Heading>
          <p>No recipes found for "{searchQuery}". Try a different search term.</p>
        </Alert>
      )}

      <RecipeGrid recipes={displayRecipes} currentPage={validPage} />

      {!loading && displayRecipes.length > 0 && (
        <PaginationControl
          currentPage={validPage}
          totalItems={displayRecipes.length}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      )}

      {loading && displayRecipes.length > 0 && (
        <div className="text-center mt-4">
          <Spinner animation="border" size="sm" />
        </div>
      )}
    </Container>
  );
}
