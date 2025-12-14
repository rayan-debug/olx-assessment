import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useMemo, useState } from 'react';
import styles from '../../styles/Layout.module.css';

function IconLocation(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" {...props}>
      <path
        d="M12 22s7-4.6 7-12a7 7 0 1 0-14 0c0 7.4 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 13.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function IconChevronDown(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" {...props}>
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconSearch(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" {...props}>
      <path d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function IconPlus(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" {...props}>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const locale: 'en' | 'ar' = router.locale === 'ar' ? 'ar' : 'en';

  const [query, setQuery] = useState('');

  const labels = useMemo(() => {
    return {
      location: locale === 'ar' ? 'لبنان' : 'Lebanon',
      placeholder:
        locale === 'ar' ? 'ابحث عن سيارات، موبايلات والمزيد...' : 'Find Cars, Mobile Phones and more...',
      login: locale === 'ar' ? 'تسجيل الدخول' : 'Login',
      sell: locale === 'ar' ? 'بيع' : 'Sell',
    };
  }, [locale]);

  // keep input synced with URL (?q=...)
  useEffect(() => {
    const urlQ = typeof router.query.q === 'string' ? router.query.q : '';
    setQuery(urlQ);
  }, [router.query.q]);

  const submitSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const q = query.trim();

    await router.push(
      {
        pathname: '/',
        query: q ? { q } : {},
      },
      undefined,
      { locale }
    );
  };

  const switchLocale = async () => {
    const next = locale === 'en' ? 'ar' : 'en';
    await router.push(router.asPath, router.asPath, { locale: next });
  };

  return (
    <div className={`${styles.page} ${locale === 'ar' ? styles.rtl : ''}`} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link href="/" className={styles.brand} aria-label="Home">
            <span className={styles.brandText}>olx</span>
          </Link>

          <button type="button" className={styles.locationBtn} aria-label="Location">
            <IconLocation className={styles.iconMuted} />
            <span className={styles.locationText}>{labels.location}</span>
            <IconChevronDown className={styles.iconMuted} />
          </button>

          {/* SEARCH (submit on enter + button) */}
          <form className={styles.search} onSubmit={submitSearch}>
            <input
              className={styles.searchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.placeholder}
              aria-label="Search"
            />
            <button type="submit" className={styles.searchBtn} aria-label="Search button">
              <IconSearch />
            </button>
          </form>

          <div className={styles.actions}>
            <button type="button" className={styles.langBtn} onClick={switchLocale}>
              {locale === 'en' ? 'العربية' : 'English'}
            </button>

            <button type="button" className={styles.loginBtn}>
              {labels.login}
            </button>

            <Link href="/post-ad" className={styles.sellBtn}>
              <IconPlus />
              <span>{labels.sell}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.container}>{children}</div>
      </main>
    </div>
  );
}
