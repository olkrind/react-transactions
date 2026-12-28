import { useEffect, useEffectEvent, useReducer, useRef } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';
import { fetchTransactions } from '../api/transactions';
import { Card } from '../components/Card';
import { Filters, type StatusFilter } from '../components/Filters';
import { TransactionTable } from '../components/TransactionTable';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { filtersReducer, initialFilters } from '../state/filters';

export function TransactionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const status = (searchParams.get('status') ?? 'all') as StatusFilter;
  const page = Number(searchParams.get('page') ?? '1');
  const q = searchParams.get('q') ?? '';

  const [filters, dispatch] = useReducer(filtersReducer, { ...initialFilters, query: q });
  const debouncedQuery = useDebouncedValue(filters.query, 300);

  const writeQuery = useEffectEvent((query: string) => {
    if (query === q) return;
    setSearchParams((prev) => {
      if (query) prev.set('q', query);
      else prev.delete('q');
      prev.delete('page');
      return prev;
    });
  });

  useEffect(() => {
    writeQuery(debouncedQuery);
  }, [debouncedQuery]);

  function handleStatusChange(next: StatusFilter) {
    setSearchParams((prev) => {
      if (next === 'all') prev.delete('status');
      else prev.set('status', next);
      prev.delete('page');
      return prev;
    });
  }

  function handlePageChange(next: number) {
    setSearchParams((prev) => {
      prev.set('page', String(next));
      return prev;
    });
  }

  const params = { status, query: q, page };
  const { data, isPending, isError, error, isPlaceholderData, refetch } = useQuery({
    queryKey: ['transactions', params],
    queryFn: () => fetchTransactions(params),
    placeholderData: keepPreviousData,
  });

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
      <Filters
        ref={searchRef}
        filters={filters}
        dispatch={dispatch}
        status={status}
        onStatusChange={handleStatusChange}
      />
      <Card title="Операции">
        {isPending && <p>Загрузка…</p>}
        {isError && (
          <p role="alert">
            Ошибка: {error.message} <button onClick={() => refetch()}>Повторить</button>
          </p>
        )}
        {data && <TransactionTable items={data.items} />}
        <button onClick={() => handlePageChange(page - 1)} disabled={page === 1}>
          Назад
        </button>
        <button onClick={() => handlePageChange(page + 1)} disabled={isPlaceholderData || !data?.hasMore}>
          Вперёд
        </button>
      </Card>
    </>
  );
}
