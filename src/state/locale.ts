import { createContext, useContext } from 'react';

export type Locale = 'ru-RU' | 'en-GB';

export const LocaleContext = createContext<Locale | null>(null);

export function useLocale(): Locale {
  const locale = useContext(LocaleContext);
  if (locale === null) {
    throw new Error('useLocale must be used inside <LocaleContext value={…}>');
  }
  return locale;
}
