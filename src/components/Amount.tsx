import { useLocale } from '../state/locale';

export function Amount({ value }: { value: number }) {
  const locale = useLocale();
  const formatted = new Intl.NumberFormat(locale, { style: 'currency', currency: 'UZS' }).format(value);

  return <span style={{ color: value < 0 ? '#c62828' : '#2e7d32' }}>{formatted}</span>;
}
