import { useRouter } from 'next/router';
import { messages, type Locale, type MessageKey } from './messages';

export function useT() {
  const { locale } = useRouter();
  const l = (locale === 'ar' ? 'ar' : 'en') as Locale;

  return (key: MessageKey) => messages[l][key];
}
