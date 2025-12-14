import { Html, Head, Main, NextScript } from 'next/document';

export default function Document({ __NEXT_DATA__ }: any) {
  const locale = __NEXT_DATA__?.locale || 'en';
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <Html lang={locale} dir={dir}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
