import type { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { useMemo, useState } from 'react';

import { Layout } from '@/components/Layout/Layout';
import styles from '@/styles/Home.module.css';
import { useT } from '@/i18n/useT';
import { getHomeInitial, getMoreAds } from '@/services/homeAds';
import type { AdCard } from '@/data/homeAds';
import { CategoriesGrid } from '@/components/CategoriesGrid/CategoriesGrid';

const HOME_KEYS = ['cars', 'apartments', 'mobiles'] as const;
type Key = (typeof HOME_KEYS)[number];

type Props = {
  ads: AdCard[];
  hasMore: Record<Key, boolean>;
  perPage: number;
};

export default function Home({ ads, hasMore: initialHasMore, perPage }: Props) {
  const t = useT();
  const router = useRouter();
  const { locale } = router;
  const safeLocale: 'en' | 'ar' = locale === 'ar' ? 'ar' : 'en';

  const [data, setData] = useState<AdCard[]>(ads);
  const [hasMore, setHasMore] = useState<Record<Key, boolean>>(initialHasMore);

  const [page, setPage] = useState<Record<Key, number>>({
    cars: 0,
    apartments: 0,
    mobiles: 0,
  });

  const [loadingMore, setLoadingMore] = useState<Record<Key, boolean>>({
    cars: false,
    apartments: false,
    mobiles: false,
  });

  // ✅ search query from URL (?q=...)
  const q = typeof router.query.q === 'string' ? router.query.q.trim().toLowerCase() : '';

  const matches = (ad: AdCard) => {
    if (!q) return true;
    const tEn = (ad.title.en ?? '').toLowerCase();
    const tAr = (ad.title.ar ?? '').toLowerCase();
    const locEn = (ad.location.en ?? '').toLowerCase();
    const locAr = (ad.location.ar ?? '').toLowerCase();

    return tEn.includes(q) || tAr.includes(q) || locEn.includes(q) || locAr.includes(q);
  };

  const groups = useMemo(() => {
    return {
      cars: data.filter((a) => a.category === 'cars' && matches(a)),
      apartments: data.filter((a) => a.category === 'apartments' && matches(a)),
      mobiles: data.filter((a) => a.category === 'mobiles' && matches(a)),
    };
  }, [data, q, safeLocale]);

  const label = (key: Key) => {
    if (key === 'cars') return safeLocale === 'ar' ? 'سيارات' : 'Cars';
    if (key === 'apartments') return safeLocale === 'ar' ? 'شقق' : 'Apartments';
    return safeLocale === 'ar' ? 'موبايلات' : 'Mobiles';
  };

  const title = (a: AdCard) => a.title[safeLocale];
  const price = (a: AdCard) => a.price[safeLocale];
  const locationText = (a: AdCard) => a.location[safeLocale];
  const timeText = (a: AdCard) => a.time?.[safeLocale] ?? (safeLocale === 'ar' ? 'اليوم' : 'Today');

  const loadMore = async (key: Key) => {
    if (loadingMore[key] || !hasMore[key]) return;

    setLoadingMore((p) => ({ ...p, [key]: true }));
    try {
      const nextPage = page[key] + 1;
      const res = await getMoreAds(key, nextPage, perPage);

      setData((prev) => [...prev, ...res.items]);
      setPage((p) => ({ ...p, [key]: nextPage }));
      setHasMore((p) => ({ ...p, [key]: res.hasMore }));
    } finally {
      setLoadingMore((p) => ({ ...p, [key]: false }));
    }
  };

  return (
    <Layout>
      <h1 className={styles.title}>{t('home')}</h1>
      <p className={styles.subtitle}>
        {q
          ? safeLocale === 'ar'
            ? `نتائج البحث عن: "${q}"`
            : `Search results for: "${q}"`
          : t('ssrSubtitle')}
      </p>

      <CategoriesGrid locale={safeLocale} />

      <div className={styles.chips}>
        {HOME_KEYS.map((k) => (
          <span key={k} className={styles.chip}>
            {label(k)}
          </span>
        ))}
      </div>

      {HOME_KEYS.map((key) => (
        <section key={key} className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{label(key)}</h2>

            <button
              className={styles.loadMoreBtn}
              type="button"
              onClick={() => loadMore(key)}
              disabled={!hasMore[key] || loadingMore[key]}
            >
              {loadingMore[key]
                ? safeLocale === 'ar'
                  ? 'جاري التحميل...'
                  : 'Loading...'
                : hasMore[key]
                ? safeLocale === 'ar'
                  ? 'المزيد'
                  : 'Load more'
                : safeLocale === 'ar'
                ? 'لا يوجد المزيد'
                : 'No more'}
            </button>
          </div>

          <div className={styles.grid}>
            {groups[key].map((ad) => (
              <article key={ad.id} className={styles.card}>
                <div className={styles.thumb}>
                  {ad.imageUrl ? (
                    <img src={ad.imageUrl} alt={title(ad)} className={styles.img} loading="lazy" />
                  ) : null}
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.cardTitle}>{title(ad)}</div>
                  <div className={styles.price}>{price(ad)}</div>
                  <div className={styles.metaRow}>
                    <span>{locationText(ad)}</span>
                    <span>{timeText(ad)}</span>
                  </div>
                </div>
              </article>
            ))}

            {/* empty-state */}
            {groups[key].length === 0 && (
              <div className={styles.empty}>
                {safeLocale === 'ar' ? 'لا توجد نتائج' : 'No results'}
              </div>
            )}
          </div>
        </section>
      ))}
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async () => {
  const res = await getHomeInitial();
  return { props: res as Props };
};
