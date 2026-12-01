import { useLocale } from '../state/locale';

export function FormattedDate({ value }: { value: string }) {
  const locale = useLocale();
  const date = new Date(`${value}T00:00:00`);

  return <time dateTime={value}>{new Intl.DateTimeFormat(locale).format(date)}</time>;
}
