import { useEffect, useState } from 'react';

export function useAsyncResource(load, enabled = true) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  const current = result?.load === load && result.attempt === attempt ? result : null;

  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();
    const { signal } = controller;
    load(signal).then(
      (data) => {
        if (!signal.aborted) setResult({ load, attempt, status: 'success', data });
      },
      (error) => {
        if (!signal.aborted && error.name !== 'AbortError') {
          setResult({ load, attempt, status: 'error' });
        }
      },
    );

    return () => controller.abort();
  }, [attempt, enabled, load]);

  return {
    status: !enabled ? 'idle' : current?.status ?? 'loading',
    data: current?.data,
    retry: () => setAttempt((previous) => previous + 1),
  };
}
