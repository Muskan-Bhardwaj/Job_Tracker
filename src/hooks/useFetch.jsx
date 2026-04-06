import { useEffect, useState } from 'react';

export function useFetch(fetcher, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    setLoading(true);
    setError(null);

    fetcher()
      .then((result) => {
        if (isMounted) setData(result);
      })
      .catch((fetchError) => {
        if (isMounted) setError(fetchError.message || 'Failed to fetch');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, dependencies);

  return { data, loading, error };
}
