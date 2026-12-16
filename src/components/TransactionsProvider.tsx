import { useReducer, type ReactNode } from 'react';
import { transactions } from '../data/transactions';
import { TransactionsContext, TransactionsDispatchContext, transactionsReducer } from '../state/transactions';

export function TransactionsProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(transactionsReducer, transactions);

  return (
    <TransactionsContext value={items}>
      <TransactionsDispatchContext value={dispatch}>{children}</TransactionsDispatchContext>
    </TransactionsContext>
  );
}
