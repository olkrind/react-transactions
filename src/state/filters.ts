import type { TransactionStatus } from '../types';

export interface FiltersState {
  status: TransactionStatus | 'all';
  query: string;
  sortDesc: boolean;
  onlyFlagged: boolean;
}

export type FiltersAction =
  | { type: 'statusChanged'; status: FiltersState['status'] }
  | { type: 'queryChanged'; query: string }
  | { type: 'sortToggled' }
  | { type: 'onlyFlaggedToggled' }
  | { type: 'reset' };

export const initialFilters: FiltersState = {
  status: 'all',
  query: '',
  sortDesc: true,
  onlyFlagged: false,
};

export function filtersReducer(state: FiltersState, action: FiltersAction): FiltersState {
  switch (action.type) {
    case 'statusChanged':
      return { ...state, status: action.status };
    case 'queryChanged':
      return { ...state, query: action.query };
    case 'sortToggled':
      return { ...state, sortDesc: !state.sortDesc };
    case 'onlyFlaggedToggled':
      return { ...state, onlyFlagged: !state.onlyFlagged };
    case 'reset':
      return initialFilters;
    default: {
      const unreachable: never = action;
      return unreachable;
    }
  }
}
