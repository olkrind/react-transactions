import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { StatusBadge } from './StatusBadge';

test('shows a readable label for a failed transaction', () => {
  render(<StatusBadge status="failed" />);
  expect(screen.getByText('Ошибка')).toBeInTheDocument();
});
