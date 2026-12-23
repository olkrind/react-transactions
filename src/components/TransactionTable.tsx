import type { Transaction } from '../types';
import { Amount } from './Amount';
import { TransactionRow } from './TransactionRow';

export function TransactionTable({ items }: { items: Transaction[] }) {
  if (items.length === 0) {
    return <p>Операций нет</p>;
  }

  const total = items.reduce((sum, t) => sum + t.amount, 0);

  return (
    <table>
      <thead>
        <tr>
          <th>Дата</th>
          <th>Описание</th>
          <th>Сумма</th>
          <th>Статус</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {items.map((t) => (
          <TransactionRow key={t.id} transaction={t} />
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th colSpan={2}>Итого</th>
          <th>
            <Amount value={total} />
          </th>
          <th></th>
        </tr>
      </tfoot>
    </table>
  );
}
