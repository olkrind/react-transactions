import type { Dispatch } from 'react';
import type { FiltersAction, FiltersState } from '../state/filters';

interface FiltersProps {
  filters: FiltersState;
  dispatch: Dispatch<FiltersAction>;
}

export function Filters({ filters, dispatch }: FiltersProps) {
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
          type="search"
          value={filters.query}
          onChange={(e) => dispatch({ type: 'queryChanged', query: e.target.value })}
        />
      </label>
      <label>
        <input
          type="checkbox"
          checked={filters.onlyFlagged}
          onChange={() => dispatch({ type: 'onlyFlaggedToggled' })}
        />{' '}
        Только отмеченные
      </label>
      <button onClick={() => dispatch({ type: 'sortToggled' })}>Дата {filters.sortDesc ? '↓' : '↑'}</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Сбросить</button>
    </div>
  );
}
