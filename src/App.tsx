import { useEffect, useReducer, useRef, useState } from 'react';
import { Card } from './components/Card';
import { Filters } from './components/Filters';
import { TransactionTable } from './components/TransactionTable';
import { filtersReducer, initialFilters, type FiltersAction } from './state/filters';
import { LocaleContext, type Locale } from './state/locale';
import { useTransactions } from './hooks/useTransactions';
import { useDebouncedValue } from './hooks/useDebouncedValue';
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters);
  const [locale, setLocale] = useLocalStorage<Locale>('locale', 'ru-RU');
  const [page, setPage] = useState(1);
  const debouncedQuery = useDebouncedValue(filters.query, 300);

  const {
    page: data,
    loadStatus,
    error,
    retry,
  } = useTransactions({
    status: filters.status,
    query: debouncedQuery,
    page,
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
    <LocaleContext value={locale}>
      {/* var 2 */}
      <title>{title}</title>
      {/*  */}
      <main>
        <button onClick={() => setLocale(locale === 'ru-RU' ? 'en-GB' : 'ru-RU')}>
          {locale === 'ru-RU' ? 'EN' : 'RU'}
        </button>
        <h1>История операций</h1>
        <Filters ref={searchRef} filters={filters} dispatch={handleFiltersChange} />
        <Card title="Операции">
          {/*{loadStatus === 'loading' && <p>Загрузка…</p>}*/}
          {loadStatus === 'loading' && !data && <p>Загрузка…</p>}
          {loadStatus === 'error' && (
            <p role="alert">
              Ошибка: {error} <button onClick={retry}>Повторить</button>
            </p>
          )}
          {/*{loadStatus === 'success' && data && <TransactionTable items={data.items} />}*/}
          {loadStatus !== 'error' && data && (
            <div style={{ opacity: loadStatus === 'loading' ? 0.5 : 1 }}>
              <TransactionTable items={data.items} />
            </div>
          )}
          <button onClick={() => setPage(page - 1)} disabled={page === 1}>
            Назад
          </button>
          <button onClick={() => setPage(page + 1)} disabled={loadStatus !== 'success' || !data?.hasMore}>
            Вперёд
          </button>
        </Card>
      </main>
    </LocaleContext>
  );
}
