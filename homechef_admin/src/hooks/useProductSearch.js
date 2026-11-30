import { useEffect, useState } from 'react';
import api from '../api/axiosClient.js';

export const PAGE_SIZE = 15;

const pending = { data: [], total: 0, loading: true, error: '' };

export default function useProductSearch({ q, category, status, page }) {
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const requestKey = JSON.stringify([q, category, status, page, attempt]);

  useEffect(() => {
    const controller = new AbortController();
    const params = { q: q || undefined, category: category || undefined, status: status || undefined, page, limit: PAGE_SIZE };

    setResult(null);
    api.get('/products', { params, signal: controller.signal })
      .then(({ data: { data, total } }) => {
        if (!controller.signal.aborted) {
          setResult({ requestKey, data, total, loading: false, error: '' });
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setResult({
            requestKey,
            data: [],
            total: 0,
            loading: false,
            error: error.response?.data?.message ?? error.message,
          });
        }
      });

    return () => controller.abort();
  }, [q, category, status, page, requestKey]);

  const current = result?.requestKey === requestKey ? result : pending;
  return { ...current, reload: () => setAttempt((value) => value + 1) };
}
