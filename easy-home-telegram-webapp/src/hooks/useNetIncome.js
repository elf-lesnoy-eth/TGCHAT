// src/hooks/useNetIncome.js
import { useEffect, useState } from 'react';

export function useNetIncome() {
  const [value, setValue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/net-income')
      .then(r => r.json())
      .then(d => setValue(Number(d.net_income || 0)))
      .catch((e) => setError(String(e?.message || e)))
      .finally(() => setLoading(false));
  }, []);

  return { value, loading, error };
}
