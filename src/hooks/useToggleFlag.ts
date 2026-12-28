import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toggleFlag, type TransactionsPage } from '../api/transactions';

export function useToggleFlag() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: toggleFlag,
    onMutate: async (id: number) => {
      await queryClient.cancelQueries({ queryKey: ['transactions'] });
      const previous = queryClient.getQueriesData<TransactionsPage>({ queryKey: ['transactions'] });
      queryClient.setQueriesData<TransactionsPage>({ queryKey: ['transactions'] }, (old) =>
        old
          ? { ...old, items: old.items.map((t) => (t.id === id ? { ...t, flagged: !t.flagged } : t)) }
          : old,
      );
      return { previous };
    },
    onError: (_error, _id, context) => {
      context?.previous.forEach(([queryKey, data]) => queryClient.setQueryData(queryKey, data));
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['transactions'] }),
  });
}
