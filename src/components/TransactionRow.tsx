import type { Transaction } from '../types';
import { Amount } from './Amount.tsx';
import { FormattedDate } from './FormattedDate';
import { StatusBadge } from './StatusBadge.tsx';

export function TransactionRow({ transaction }: { transaction: Transaction }) {
  return (
    <tr className={transaction.status === 'failed' ? 'row--failed' : undefined}>
      <td>
        <FormattedDate value={transaction.date} />
      </td>
      <td>{transaction.description}</td>
      <td className="amount">
        <Amount value={transaction.amount} />
      </td>
      <td>
        <StatusBadge status={transaction.status} />
      </td>
    </tr>
  );
}
