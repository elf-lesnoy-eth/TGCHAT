import { useEffect, useState } from 'react';

export function useNetIncome() {
  const [value, setValue] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/net-income')
      .then((r) => r.json())
      .then((d) => setValue(Number(d.net_income || 0)))
      .catch(() => setValue(0))
      .finally(() => setLoading(false));
  }, []);

  return { value, loading };
}
