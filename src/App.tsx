import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { FlaggedPage } from './pages/FlaggedPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { TransactionsPage } from './pages/TransactionsPage';
import { TransactionPage } from './pages/TransactionPage';
import { LocaleContext, type Locale } from './state/locale';
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
  const [locale, setLocale] = useLocalStorage<Locale>('locale', 'ru-RU');

  return (
    <LocaleContext value={locale}>
      <button onClick={() => setLocale(locale === 'ru-RU' ? 'en-GB' : 'ru-RU')}>
        {locale === 'ru-RU' ? 'EN' : 'RU'}
      </button>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<TransactionsPage />} />
          <Route path="flagged" element={<FlaggedPage />} />
          <Route path="transactions/:id" element={<TransactionPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </LocaleContext>
  );
}
