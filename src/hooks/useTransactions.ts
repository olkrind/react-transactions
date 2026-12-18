import { useEffect, useState } from 'react';
import { fetchTransactions, type TransactionsPage, type TransactionsParams } from '../api/transactions';

interface Result {
  key: string;
  data: TransactionsPage | null;
  error: string | null;
}

function keyOf({ status, query, page }: TransactionsParams) {
  return `${status}|${query}|${page}`;
}

export function useTransactions({ status, query, page }: TransactionsParams) {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let ignore = false;
    const key = keyOf({ status, query, page });
    fetchTransactions({ status, query, page })
      .then((data) => {
        if (!ignore) setResult({ key, data, error: null });
      })
      .catch((e: Error) => {
        if (!ignore) setResult({ key, data: null, error: e.message });
      });
    return () => {
      ignore = true;
    };
  }, [status, query, page]);

  const isCurrent = result !== null && result.key === keyOf({ status, query, page });
  const loadStatus = !isCurrent ? 'loading' : result.error ? 'error' : 'success';

  return {
    page: result?.data ?? null, // во время загрузки — прошлые данные
    loadStatus,
    error: isCurrent ? result.error : null,
  };
}
