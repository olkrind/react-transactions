import type { TransactionStatus } from '../types';

export type StatusFilter = TransactionStatus | 'all';

interface FiltersProps {
  status: StatusFilter;
  onStatusChange: (status: StatusFilter) => void;
  query: string;
  onQueryChange: (query: string) => void;
}

export function Filters({ status, onStatusChange, query, onQueryChange }: FiltersProps) {
  return (
    <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
      <label>
        Статус{' '}
        <select value={status} onChange={(e) => onStatusChange(e.target.value as StatusFilter)}>
          <option value="all">Все</option>
          <option value="completed">Выполнена</option>
          <option value="pending">В обработке</option>
          <option value="failed">Ошибка</option>
        </select>
      </label>
      <label>
        Поиск <input type="search" value={query} onChange={(e) => onQueryChange(e.target.value)} />
      </label>
    </div>
  );
}
