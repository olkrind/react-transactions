import type { Transaction } from '../types';
import { TransactionRow } from './TransactionRow';

interface TransactionRowProps {
    items: Transaction[];
    onToggleFlag: (id: number) => void;
}

export function TransactionTable({ items, onToggleFlag }: TransactionRowProps) {
    if (items.length === 0) {
        return <p>Операций нет</p>;
    }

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
                <TransactionRow key={t.id} transaction={t} onToggleFlag={onToggleFlag} />
            ))}
            </tbody>
        </table>
    );
}