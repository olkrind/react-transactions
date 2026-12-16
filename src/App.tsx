import { Card } from './components/Card';
import { TransactionTable } from './components/TransactionTable.tsx';
import { useReducer, useState } from 'react';
import { Filters } from './components/Filters';
import { NewTransactionForm } from './components/NewTransactionForm';
import { filtersReducer, initialFilters } from './state/filters';
import { LocaleContext, type Locale } from './state/locale';
import { useTransactions, useTransactionsDispatch } from './state/transactions';
import type { Transaction } from './types';

function App() {
  const items = useTransactions();
  const transactionsDispatch = useTransactionsDispatch();
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters);
  const [locale, setLocale] = useState<Locale>('ru-RU');

  const visible = items
    .filter((t) => filters.status === 'all' || t.status === filters.status)
    .filter((t) => !filters.onlyFlagged || t.flagged)
    .filter((t) => t.description.toLowerCase().includes(filters.query.trim().toLowerCase()))
    .toSorted((a, b) => (filters.sortDesc ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));

  function handleAdd(transaction: Omit<Transaction, 'id'>) {
    const id = Math.max(0, ...items.map((t) => t.id)) + 1;
    transactionsDispatch({ type: 'added', transaction: { ...transaction, id } });
  }

  return (
    <LocaleContext value={locale}>
      <main>
        <button onClick={() => setLocale(locale === 'ru-RU' ? 'en-GB' : 'ru-RU')}>
          {locale === 'ru-RU' ? 'EN' : 'RU'}
        </button>

        <h1>История операций</h1>

        <NewTransactionForm onAdd={handleAdd} />

        <Filters filters={filters} dispatch={dispatch} />

        <Card title="Операции" actions={visible.length > 0 && <span>{visible.length} шт.</span>}>
          <p>
            Найдено: {visible.length} из {items.length}
          </p>
          <TransactionTable items={visible} />
        </Card>
      </main>
    </LocaleContext>
  );
}

export default App;
