import type { Transaction } from '../types';
import { Amount } from './Amount.tsx';
import { FormattedDate } from './FormattedDate';
import { StatusBadge } from './StatusBadge.tsx';

interface TransactionRowProps {
    transaction: Transaction;
    onToggleFlag: (id: number) => void;
}

export function TransactionRow({ transaction, onToggleFlag }: TransactionRowProps) {
    return (
        <tr>
            <td><FormattedDate value={transaction.date} /></td>
            <td>{transaction.description}</td>
            <td><Amount value={transaction.amount}/></td>
            <td><StatusBadge status={transaction.status}/></td>
            <td>
                <button onClick={() => onToggleFlag(transaction.id)} aria-label="Отметить" >
                    {transaction.flagged ?  '★' : '☆'}
                </button>
            </td>
        </tr>
    );
}