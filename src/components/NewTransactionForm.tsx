import { useState, type SubmitEvent } from 'react';
import type { Transaction } from '../types';

interface NewTransactionFormProps {
  onAdd: (transaction: Omit<Transaction, 'id'>) => void;
}

function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function NewTransactionForm({ onAdd }: NewTransactionFormProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    onAdd({ date: today(), description: description.trim(), amount: Number(amount), status: 'completed' });
    setDescription('');
    setAmount('');
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
      <label>
        Описание <input required value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      <label>
        Сумма <input required type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </label>
      <button type="submit">Добавить</button>
    </form>
  );
}
