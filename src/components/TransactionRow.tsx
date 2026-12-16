import { useTransactionsDispatch } from '../state/transactions';
import type { Transaction } from '../types';
import { Amount } from './Amount.tsx';
import { FormattedDate } from './FormattedDate';
import { StatusBadge } from './StatusBadge.tsx';

interface TransactionRowProps {
    transaction: Transaction;
}

export function TransactionRow({ transaction }: TransactionRowProps) {
    const dispatch = useTransactionsDispatch();

    return (
        <tr className={transaction.status === 'failed' ? 'row--failed' : undefined}>
            <td><FormattedDate value={transaction.date} /></td>
            <td>{transaction.description}</td>
            <td className="amount"><Amount value={transaction.amount}/></td>
            <td><StatusBadge status={transaction.status}/></td>
            <td>
                <button onClick={() => dispatch({ type: 'flagToggled', id: transaction.id })} aria-label="Отметить" >
                    {transaction.flagged ?  '★' : '☆'}
                </button>
                <button onClick={() => dispatch({ type: 'deleted', id: transaction.id })} aria-label="Удалить">
                    ✕
                </button>
            </td>
        </tr>
    );
}