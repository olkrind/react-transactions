import { screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { fetchTransactions } from '../api/transactions';
import { renderWithProviders } from '../test/render';
import { TransactionsPage } from './TransactionsPage';

// vi.mock('../api/transactions', () => ({
//   fetchTransactions: vi.fn(),
//   fetchTransaction: vi.fn(),
//   toggleFlag: vi.fn(),
// }));

vi.mock(import('../api/transactions'), async (importOriginal) => ({
  ...(await importOriginal()),
  fetchTransactions: vi.fn(),
}));

test('requests failed transactions when the URL has status=failed', async () => {
  vi.mocked(fetchTransactions).mockResolvedValue({
    items: [{ id: 5, date: '2026-10-06', description: 'Возврат покупателю', amount: -6000, status: 'failed' }],
    total: 1,
    hasMore: false,
  });

  renderWithProviders(<TransactionsPage />, { route: '/?status=failed' });

  expect(await screen.findByText('Возврат покупателю')).toBeInTheDocument();
  expect(fetchTransactions).toHaveBeenCalledWith({ status: 'failed', query: '', page: 1 });
});
