import { useEffect, useState } from 'react';
import { fetchTransactions, type TransactionsPage, type TransactionsParams } from '../api/transactions';

export function useTransactions({ status, query, page }: TransactionsParams) {
  const [data, setData] = useState<TransactionsPage | null>(null);
  const [loadStatus, setLoadStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    setLoadStatus('loading');
    fetchTransactions({ status: status, query: query, page })
      .then((result) => {
        if (ignore) return;
        setData(result);
        setLoadStatus('success');
      })
      .catch((e: Error) => {
        if (ignore) return;
        setError(e.message);
        setLoadStatus('error');
      });
    return () => {
      ignore = true;
    };
  }, [status, query, page]);

  return { page: data, loadStatus, error };
}
