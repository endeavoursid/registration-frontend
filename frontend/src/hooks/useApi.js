import { useState, useCallback } from 'react';
import { http } from '../api/http';

export default function useApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState(null);

  const request = useCallback(async (path, opts) => {
    setLoading(true); setError(null);
    try {
      const res = await http(path, opts);
      return res;
    } catch (e) {
      setError(e);
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  return { request, loading, error };
}
