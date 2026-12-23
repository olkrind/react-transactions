import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toggleFlag } from '../api/transactions';

export function useToggleFlag() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: toggleFlag,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['transactions'] }),
  });
}
