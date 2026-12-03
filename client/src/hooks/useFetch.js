import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';

// GET a path and track loading/error state. Pass null to skip. Call reload() to refetch.
export function useFetch(path) {
  const [state, setState] = useState({ data: null, loading: Boolean(path), error: '' });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!path) return undefined;
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: '' }));
    api(path)
      .then((data) => !cancelled && setState({ data, loading: false, error: '' }))
      .catch((err) => !cancelled && setState({ data: null, loading: false, error: err.message }));
    return () => {
      cancelled = true;
    };
  }, [path, tick]);

  const reload = useCallback(() => setTick((t) => t + 1), []);
  return { ...state, reload };
}
