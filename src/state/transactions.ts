import { createContext, useContext, type Dispatch } from 'react';
import type { Transaction } from '../types';

export type TransactionsAction =
  | { type: 'added'; transaction: Transaction }
  | { type: 'deleted'; id: number }
  | { type: 'flagToggled'; id: number };

export function transactionsReducer(state: Transaction[], action: TransactionsAction): Transaction[] {
  switch (action.type) {
    case 'added':
      return [...state, action.transaction];
    case 'deleted':
      return state.filter((t) => t.id !== action.id);
    case 'flagToggled':
      return state.map((t) => (t.id === action.id ? { ...t, flagged: !t.flagged } : t));
    default: {
      const unreachable: never = action;
      return unreachable;
    }
  }
}

export const TransactionsContext = createContext<Transaction[] | null>(null);
export const TransactionsDispatchContext = createContext<Dispatch<TransactionsAction> | null>(null);

export function useTransactions(): Transaction[] {
  const items = useContext(TransactionsContext);
  if (items === null) {
    throw new Error('useTransactions must be used inside <TransactionsProvider>');
  }
  return items;
}

export function useTransactionsDispatch(): Dispatch<TransactionsAction> {
  const dispatch = useContext(TransactionsDispatchContext);
  if (dispatch === null) {
    throw new Error('useTransactionsDispatch must be used inside <TransactionsProvider>');
  }
  return dispatch;
}
