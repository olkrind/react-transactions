import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';
import { fetchTransaction, NotFoundError } from '../api/transactions';
import { Amount } from '../components/Amount';
import { FormattedDate } from '../components/FormattedDate';
import { StatusBadge } from '../components/StatusBadge';
import { NotFoundPage } from './NotFoundPage';

export function TransactionPage() {
  const { id } = useParams();
  const transactionId = Number(id);

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['transaction', transactionId],
    queryFn: () => fetchTransaction(transactionId),
    retry: (failureCount, error) => !(error instanceof NotFoundError) && failureCount < 3,
  });

  if (isPending) return <p>Загрузка…</p>;
  if (isError) {
    if (error instanceof NotFoundError) return <NotFoundPage />;
    return <p role="alert">{error.message}</p>;
  }

  return (
    <article>
      <h1>{data.description}</h1>
      <p>
        <FormattedDate value={data.date} /> · <Amount value={data.amount} />
      </p>
      <StatusBadge status={data.status} />
    </article>
  );
}
