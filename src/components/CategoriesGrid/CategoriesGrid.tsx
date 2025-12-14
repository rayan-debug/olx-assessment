import Link from 'next/link';
import { TOP_CATEGORIES } from '@/constants/categories';
import { CategoryIcon } from '@/components/CategoryIcon/CategoryIcon';
import styles from './CategoriesGrid.module.css';

export function CategoriesGrid({ locale }: { locale: 'en' | 'ar' }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{locale === 'ar' ? 'كل الفئات' : 'All categories'}</h2>

      <div className={styles.grid}>
        {TOP_CATEGORIES.map((c) => (
          <Link
            key={c.key}
            href={`/post-ad?top=${c.key}`}
            className={styles.card}
          >
            <div className={styles.iconWrap}>
              <CategoryIcon name={c.key} className={styles.icon} />
            </div>
            <div className={styles.label}>{c.label[locale]}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
