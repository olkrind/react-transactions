import { useEffect, useReducer, useRef, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { fetchTransactions } from '../api/transactions';
import { Card } from '../components/Card';
import { Filters } from '../components/Filters';
import { TransactionTable } from '../components/TransactionTable';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { filtersReducer, initialFilters, type FiltersAction } from '../state/filters';

export function TransactionsPage() {
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters);
  const debouncedQuery = useDebouncedValue(filters.query, 300);
  const [page, setPage] = useState(1);
  const params = { status: filters.status, query: debouncedQuery, page };

  const { data, isPending, isError, error, isPlaceholderData, refetch } = useQuery({
    queryKey: ['transactions', params],
    queryFn: () => fetchTransactions(params),
    placeholderData: keepPreviousData,
  });

  function handleFiltersChange(action: FiltersAction) {
    dispatch(action);
    setPage(1);
  }

  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === '/' && document.activeElement !== searchRef.current) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const title = `Операции: ${data?.total ?? 0}`;
  // /* var 1 */
  // useEffect(() => {
  //   document.title = title;
  // }, [title]);
  // /*  */

  return (
    <>
      {/* var 2 */}
      <title>{title}</title>
      {/*  */}
      <h1>История операций</h1>
      <Filters ref={searchRef} filters={filters} dispatch={handleFiltersChange} />
      <Card title="Операции">
        {isPending && <p>Загрузка…</p>}
        {isError && (
          <p role="alert">
            Ошибка: {error.message} <button onClick={() => refetch()}>Повторить</button>
          </p>
        )}
        {!isError && data && (
          <div style={{ opacity: isPlaceholderData ? 0.5 : 1 }}>
            <TransactionTable items={data.items} />
          </div>
        )}
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Назад
        </button>
        <button onClick={() => setPage(page + 1)} disabled={isPlaceholderData || !data?.hasMore}>
          Вперёд
        </button>
      </Card>
    </>
  );
}
