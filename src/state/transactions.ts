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
