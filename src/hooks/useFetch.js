/**
 * useFetch — Custom Hook for Async Data Loading
 * ----------------------------------------------
 * Custom hooks let you reuse stateful logic across components.
 * This hook wraps any async function and exposes loading/error/data states
 * so pages don't repeat the same try/catch/useEffect boilerplate.
 *
 * Usage:
 *   const { data, loading, error, refetch } = useFetch(
 *     () => fetchAllRecipes(50),
 *     []  // dependency array — re-fetch when these values change
 *   );
 */
import { useState, useEffect, useCallback } from 'react';

export default function useFetch(fetchFn, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useCallback memoizes fetchData so useEffect doesn't loop infinitely
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn();
      setData(result);
    } catch (err) {
      setError(err.message || 'An error occurred');
      setData(null);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  // Run fetch when the component mounts or dependencies change
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Expose refetch so UI can offer a "Retry" button after errors
  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch };
}
