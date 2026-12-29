import { useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router';
import { transactionQuery } from '../api/queries';
import { useToggleFlag } from '../hooks/useToggleFlag';
import type { Transaction } from '../types';
import { Amount } from './Amount';
import { FormattedDate } from './FormattedDate';
import { StatusBadge } from './StatusBadge';

export function TransactionRow({ transaction }: { transaction: Transaction }) {
  const toggle = useToggleFlag();
  const queryClient = useQueryClient();

  return (
    <tr>
      <td>
        <FormattedDate value={transaction.date} />
      </td>
      <td>
        <Link
          to={`/transactions/${transaction.id}`}
          onMouseEnter={() => queryClient.prefetchQuery(transactionQuery(transaction.id))}
        >
          {transaction.description}
        </Link>
      </td>
      <td>
        <Amount value={transaction.amount} />
      </td>
      <td>
        <StatusBadge status={transaction.status} />
      </td>
      <td>
        <button onClick={() => toggle.mutate(transaction.id)} disabled={toggle.isPending} aria-label="Отметить">
          {transaction.flagged ? '★' : '☆'}
        </button>
      </td>
    </tr>
  );
}
