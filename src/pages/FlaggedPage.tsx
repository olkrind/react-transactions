import { useQuery } from '@tanstack/react-query';
import { fetchFlaggedTransactions } from '../api/transactions';
import { Card } from '../components/Card';
import { TransactionTable } from '../components/TransactionTable';

export function FlaggedPage() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['transactions', 'flagged'],
    queryFn: fetchFlaggedTransactions,
  });

  return (
    <>
      <h1>Отмеченные операции</h1>
      <Card title="Операции">
        {isPending && <p>Загрузка…</p>}
        {isError && <p role="alert">Ошибка: {error.message}</p>}
        {data && <TransactionTable items={data.items} />}
      </Card>
    </>
  );
}
