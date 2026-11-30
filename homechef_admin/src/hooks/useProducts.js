import { useEffect, useState } from 'react';
import api from '../api/axiosClient.js';

export default function useProducts() {
  const [result, setResult] = useState({ products: [], loading: true, error: '' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    api.get('/products', { params: { page: 1, limit: 15 }, signal: controller.signal })
      .then(({ data }) => {
        if (!controller.signal.aborted) {
          setResult({ products: data.data, loading: false, error: '' });
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setResult({
            products: [],
            loading: false,
            error: error.response?.data?.message ?? error.message,
          });
        }
      });

    return () => controller.abort();
  }, [attempt]);

  function reload() {
    setResult({ products: [], loading: true, error: '' });
    setAttempt((value) => value + 1);
  }

  return { ...result, reload };
}
