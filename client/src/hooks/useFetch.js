
import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';

export function useFetch(path) {
  const [state, setState] = useState({
    data: null,
    loading: Boolean(path),
    error: '',
  });

  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!path) {
      setState({ data: null, loading: false, error: '' });
      return undefined;
    }

    let cancelled = false;

    setState((previous) => ({
      ...previous,
      loading: true,
      error: '',
    }));

    api(path)
      .then((data) => {
        if (!cancelled) {
          setState({ data, loading: false, error: '' });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setState({
            data: null,
            loading: false,
            error: err.message,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [path, tick]);

  const reload = useCallback(() => {
    setTick((previous) => previous + 1);
  }, []);

  return { ...state, reload };
}
