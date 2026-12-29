import { describe, expect, test } from 'vitest';
import { filtersReducer, initialFilters } from './filters';

describe('filtersReducer', () => {
  test('updates the query', () => {
    const next = filtersReducer(initialFilters, { type: 'queryChanged', query: 'продажа' });
    expect(next.query).toBe('продажа');
  });

  test('does not mutate the previous state', () => {
    const prev = { ...initialFilters };
    filtersReducer(prev, { type: 'sortToggled' });
    expect(prev).toEqual(initialFilters);
  });

  test('reset returns the initial state', () => {
    const changed = filtersReducer(initialFilters, { type: 'queryChanged', query: 'x' });
    expect(filtersReducer(changed, { type: 'reset' })).toEqual(initialFilters);
  });
});
