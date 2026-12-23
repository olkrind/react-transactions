import type { Dispatch, Ref } from 'react';
import type { FiltersAction, FiltersState } from '../state/filters';
import type { TransactionStatus } from '../types';

export type StatusFilter = TransactionStatus | 'all';

interface FiltersProps {
  filters: FiltersState;
  dispatch: Dispatch<FiltersAction>;
  status: StatusFilter;
  onStatusChange: (status: StatusFilter) => void;
  ref?: Ref<HTMLInputElement>;
}

export function Filters({ filters, dispatch, status, onStatusChange, ref }: FiltersProps) {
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
        Поиск{' '}
        <input
          ref={ref}
          type="search"
          value={filters.query}
          onChange={(e) => dispatch({ type: 'queryChanged', query: e.target.value })}
        />
      </label>
      <button onClick={() => dispatch({ type: 'reset' })}>Сбросить</button>
    </div>
  );
}
