import { queryOptions } from '@tanstack/react-query';
import { fetchTransaction, NotFoundError } from './transactions';

export function transactionQuery(id: number) {
  return queryOptions({
    queryKey: ['transaction', id],
    queryFn: () => fetchTransaction(id),
    retry: (failureCount, error) => !(error instanceof NotFoundError) && failureCount < 3,
  });
}
