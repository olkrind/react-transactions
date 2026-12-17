import { useReducer, useState } from 'react';
import { Card } from './components/Card';
import { Filters } from './components/Filters';
import { TransactionTable } from './components/TransactionTable';
import { filtersReducer, initialFilters } from './state/filters';
import { LocaleContext, type Locale } from './state/locale';
import { useTransactions } from './hooks/useTransactions.ts';

export default function App() {
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters);
  const [locale, setLocale] = useState<Locale>('ru-RU');

  const { page, loadStatus, error } = useTransactions({
    status: filters.status,
    query: filters.query,
    page: 1,
  });

  return (
    <LocaleContext value={locale}>
      <main>
        <button onClick={() => setLocale(locale === 'ru-RU' ? 'en-GB' : 'ru-RU')}>
          {locale === 'ru-RU' ? 'EN' : 'RU'}
        </button>
        <h1>История операций</h1>
        <Filters filters={filters} dispatch={dispatch} />
        <Card title="Операции">
          {loadStatus === 'loading' && <p>Загрузка…</p>}
          {loadStatus === 'error' && <p role="alert">Ошибка: {error}</p>}
          {loadStatus === 'success' && page && <TransactionTable items={page.items} />}
        </Card>
      </main>
    </LocaleContext>
  );
}
