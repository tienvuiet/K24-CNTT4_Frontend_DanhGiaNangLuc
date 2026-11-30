import { useEffect, useState } from 'react';
import api from '../api/axiosClient.js';

export default function useCategories() {
  const [result, setResult] = useState({ categories: [], loading: true, error: '' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    api.get('/categories', { signal: controller.signal })
      .then(({ data }) => {
        if (!controller.signal.aborted) {
          setResult({ categories: data, loading: false, error: '' });
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setResult({
            categories: [],
            loading: false,
            error: error.response?.data?.message ?? 'Không tải được danh mục.',
          });
        }
      });

    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setResult({ categories: [], loading: true, error: '' });
    setAttempt((value) => value + 1);
  }

  return { ...result, retry };
}
