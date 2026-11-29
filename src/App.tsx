import { Card } from './components/Card';
import { TransactionTable } from './components/TransactionTable.tsx';
import { transactions } from './data/transactions';
import { useState } from 'react';
import { Filters, type StatusFilter } from './components/Filters';

function App() {
  const [items, setItems] = useState(transactions);
  const [status, setStatus] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');
  const [sortDesc, setSortDesc] = useState(true);

  const visible = items
    .filter((t) => status === 'all' || t.status === status)
    .filter((t) => t.description.toLowerCase().includes(query.trim().toLowerCase()));

  const sorted = visible.toSorted((a, b) => (sortDesc ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));

  function handleToggleFlag(id: number) {
    setItems(items.map((t) => (t.id === id ? { ...t, flagged: !t.flagged } : t)));
  }

  return (
    <main>
      <h1>История операций</h1>

      <Filters status={status} onStatusChange={setStatus} query={query} onQueryChange={setQuery} />

      <button onClick={() => setSortDesc(!sortDesc)}>Дата {sortDesc ? '↓' : '↑'}</button>

      <Card title="Операции" actions={<span>{transactions.length} шт.</span>}>
        <TransactionTable items={sorted} onToggleFlag={handleToggleFlag} />
      </Card>
    </main>
  );
}

export default App;
