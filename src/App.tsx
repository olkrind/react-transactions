import { Card } from './components/Card';
import { TransactionTable } from './components/TransactionTable.tsx';
import { transactions } from './data/transactions';
import { useReducer, useState } from 'react';
import { Filters } from './components/Filters';
import { filtersReducer, initialFilters } from './state/filters';
import { LocaleContext, type Locale } from './state/locale';
import { transactionsReducer } from './state/transactions';

function App() {
  const [items, transactionsDispatch] = useReducer(transactionsReducer, transactions);
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters);
  const [locale, setLocale] = useState<Locale>('ru-RU');

  const visible = items
    .filter((t) => filters.status === 'all' || t.status === filters.status)
    .filter((t) => !filters.onlyFlagged || t.flagged)
    .filter((t) => t.description.toLowerCase().includes(filters.query.trim().toLowerCase()))
    .toSorted((a, b) => (filters.sortDesc ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));

  function handleToggleFlag(id: number) {
    transactionsDispatch({ type: 'flagToggled', id });
  }

  return (
    <LocaleContext value={locale}>
      <main>
        <button onClick={() => setLocale(locale === 'ru-RU' ? 'en-GB' : 'ru-RU')}>
          {locale === 'ru-RU' ? 'EN' : 'RU'}
        </button>

        <h1>История операций</h1>

        <Filters filters={filters} dispatch={dispatch} />

        <Card title="Операции" actions={visible.length > 0 && <span>{visible.length} шт.</span>}>
          <TransactionTable items={visible} onToggleFlag={handleToggleFlag} />
        </Card>
      </main>
    </LocaleContext>
  );
}

export default App;
