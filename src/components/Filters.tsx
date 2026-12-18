import type { Dispatch, Ref } from 'react';
import type { FiltersAction, FiltersState } from '../state/filters';

interface FiltersProps {
  filters: FiltersState;
  dispatch: Dispatch<FiltersAction>;
  ref?: Ref<HTMLInputElement>;
}

export function Filters({ filters, dispatch, ref }: FiltersProps) {
  return (
    <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
      <label>
        Статус{' '}
        <select
          value={filters.status}
          onChange={(e) => dispatch({ type: 'statusChanged', status: e.target.value as FiltersState['status'] })}
        >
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
