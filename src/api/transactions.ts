import { transactions as seed } from '../data/transactions';
import type { Transaction, TransactionStatus } from '../types';

export interface TransactionsParams {
  status: TransactionStatus | 'all';
  query: string;
  page: number; // с 1
}

export interface TransactionsPage {
  items: Transaction[];
  total: number;
  hasMore: boolean;
}

export class NotFoundError extends Error {}

const PAGE_SIZE = 10;
const statuses: TransactionStatus[] = ['completed', 'pending', 'failed'];

const db: Transaction[] = [
  ...seed,
  ...Array.from({ length: 40 }, (_, i): Transaction => ({
    id: seed.length + 1 + i,
    date: `2026-09-${String((i % 28) + 1).padStart(2, '0')}`,
    description: i % 3 === 0 ? 'Комиссия площадки' : 'Продажа товаров',
    amount: i % 3 === 0 ? -1500 * (i + 1) : 4000 * (i + 1),
    status: statuses[i % 3],
  })),
];

// Случайная задержка 200–1000 мс: ответы на разные запросы приходят в разном порядке
function delay() {
  return new Promise((resolve) => setTimeout(resolve, 200 + Math.random() * 800));
}

// Функции возвращают копии объектов, как настоящий сервер: каждый ответ — новый JSON
export async function fetchTransactions(params: TransactionsParams): Promise<TransactionsPage> {
  console.log('fetchTransactions', params);
  await delay();
  if (params.query.trim().toLowerCase() === 'error') {
    throw new Error('Сервер вернул 500');
  }
  const query = params.query.trim().toLowerCase();
  const filtered = db
    .filter((t) => params.status === 'all' || t.status === params.status)
    .filter((t) => t.description.toLowerCase().includes(query))
    .toSorted((a, b) => b.date.localeCompare(a.date));
  const start = (params.page - 1) * PAGE_SIZE;
  return {
    items: filtered.slice(start, start + PAGE_SIZE).map((t) => ({ ...t })),
    total: filtered.length,
    hasMore: start + PAGE_SIZE < filtered.length,
  };
}

export async function fetchFlaggedTransactions(): Promise<TransactionsPage> {
  await delay();
  const items = db.filter((t) => t.flagged).map((t) => ({ ...t }));
  return { items, total: items.length, hasMore: false };
}

export async function fetchTransaction(id: number): Promise<Transaction> {
  await delay();
  const found = db.find((t) => t.id === id);
  if (!found) throw new NotFoundError(`Операция ${id} не найдена`);
  return { ...found };
}

export async function toggleFlag(id: number): Promise<Transaction> {
  await delay();
  const found = db.find((t) => t.id === id);
  if (!found) throw new Error(`Операция ${id} не найдена`);
  found.flagged = !found.flagged;
  return { ...found };
}
