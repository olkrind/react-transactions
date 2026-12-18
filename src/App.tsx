import { useEffect, useReducer, useRef, useState } from 'react';
import { Card } from './components/Card';
import { Filters } from './components/Filters';
import { TransactionTable } from './components/TransactionTable';
import { filtersReducer, initialFilters } from './state/filters';
import { LocaleContext, type Locale } from './state/locale';
import { useTransactions } from './hooks/useTransactions';
import { useDebouncedValue } from './hooks/useDebouncedValue';

export default function App() {
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters);
  const [locale, setLocale] = useState<Locale>('ru-RU');
  const debouncedQuery = useDebouncedValue(filters.query, 300);

  const { page, loadStatus, error, retry } = useTransactions({
    status: filters.status,
    query: debouncedQuery,
    page: 1,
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

  const title = `Операции: ${page?.total ?? 0}`;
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
        <Filters ref={searchRef} filters={filters} dispatch={dispatch} />
        <Card title="Операции">
          {loadStatus === 'loading' && <p>Загрузка…</p>}
          {loadStatus === 'error' && (
            <p role="alert">
              Ошибка: {error} <button onClick={retry}>Повторить</button>
            </p>
          )}
          {loadStatus === 'success' && page && <TransactionTable items={page.items} />}
        </Card>
      </main>
    </LocaleContext>
  );
}
