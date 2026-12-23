export interface FiltersState {
  query: string;
  sortDesc: boolean;
  onlyFlagged: boolean;
}

export type FiltersAction =
  | { type: 'queryChanged'; query: string }
  | { type: 'sortToggled' }
  | { type: 'onlyFlaggedToggled' }
  | { type: 'reset' };

export const initialFilters: FiltersState = {
  query: '',
  sortDesc: true,
  onlyFlagged: false,
};

export function filtersReducer(state: FiltersState, action: FiltersAction): FiltersState {
  switch (action.type) {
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
