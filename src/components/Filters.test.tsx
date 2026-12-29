import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { initialFilters } from '../state/filters';
import { Filters } from './Filters';

test('dispatches queryChanged when the user types', async () => {
  const user = userEvent.setup();
  const dispatch = vi.fn();
  render(<Filters filters={initialFilters} dispatch={dispatch} status="all" onStatusChange={vi.fn()} />);

  await user.type(screen.getByRole('searchbox', { name: 'Поиск' }), 'п');

  expect(dispatch).toHaveBeenCalledWith({ type: 'queryChanged', query: 'п' });
});
