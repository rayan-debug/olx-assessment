import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';

import { Layout } from '@/components/Layout/Layout';
import styles from '@/styles/PostAd.module.css';
import { fetchCategories, fetchCategoryFields } from '@/services/olxApi';
import { useT } from '@/i18n/useT';
import { DynamicForm, type ApiField } from '@/components/DynamicForm/DynamicForm';
import { CategoryIcon } from '@/components/CategoryIcon/CategoryIcon';
import type { TopCategoryKey } from '@/constants/categories';

const TOP_ICON_BY_NAME: Record<string, TopCategoryKey> = {
  Vehicles: 'vehicles',
  Properties: 'properties',
  'Mobile Phones & Accessories': 'mobiles',
  'Electronics & Home Appliances': 'electronics',
  'Home Furniture & Decor': 'furniture',
  'Business & Industrial': 'business',
  'Kids & Babies': 'kids',
  'Sports & Equipment': 'sports',
  'Hobbies, Music, Art & Books': 'hobbies',
  Jobs: 'jobs',
  'Fashion & Beauty': 'fashion',
  Services: 'services',
};
type OlxCategory = {
  id?: number;
  name?: string;
  slug?: string;
  children?: OlxCategory[];
};

function normalizeCategories(input: any): OlxCategory[] {
  if (Array.isArray(input)) return input;
  if (Array.isArray(input?.data)) return input.data;
  if (Array.isArray(input?.categories)) return input.categories;
  return [];
}

export default function PostAdPage() {
  const t = useT();
  const { locale } = useRouter();
  const safeLocale: 'en' | 'ar' = locale === 'ar' ? 'ar' : 'en';

  const [raw, setRaw] = useState<any>(null);
  const [loadingCats, setLoadingCats] = useState(true);
  const [errorCats, setErrorCats] = useState<string | null>(null);

  const [level1, setLevel1] = useState<OlxCategory | null>(null);
  const [level2, setLevel2] = useState<OlxCategory | null>(null);
  const [level3, setLevel3] = useState<OlxCategory | null>(null);

  const [fields, setFields] = useState<any>(null);
  const [loadingFields, setLoadingFields] = useState(false);
  const [errorFields, setErrorFields] = useState<string | null>(null);

  const [formValues, setFormValues] = useState<Record<string, any>>({});

  const [submitMsg, setSubmitMsg] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoadingCats(true);
    setErrorCats(null);

    fetchCategories()
      .then((data) => {
        if (!mounted) return;
        setRaw(data);
      })
      .catch(() => {
        if (!mounted) return;
        setErrorCats('Failed to load categories');
      })
      .finally(() => {
        if (!mounted) return;
        setLoadingCats(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const categories = useMemo(() => normalizeCategories(raw), [raw]);
  const l1 = categories;
  const l2 = level1?.children ?? [];
  const l3 = level2?.children ?? [];

  const selected = level3 ?? level2 ?? level1;
  const selectedSlug = selected?.slug;
  const selectedId = selected?.id;

  const resetFormSide = () => {
    setFields(null);
    setErrorFields(null);
    setFormValues({});
    setSubmitMsg(null);
    setSubmitError(null);
  };

  const handlePickL1 = (c: OlxCategory) => {
    setLevel1(c);
    setLevel2(null);
    setLevel3(null);
    resetFormSide();
  };

  const handlePickL2 = (c: OlxCategory) => {
    setLevel2(c);
    setLevel3(null);
    resetFormSide();
  };

  const handlePickL3 = (c: OlxCategory) => {
    setLevel3(c);
    resetFormSide();
  };

  const loadFields = async () => {
    if (!selectedSlug) return;

    setLoadingFields(true);
    setErrorFields(null);
    setSubmitMsg(null);
    setSubmitError(null);

    try {
      const data = await fetchCategoryFields(selectedSlug);
      setFields(data);
      setFormValues({});
    } catch {
      setErrorFields('Failed to load category fields');
    } finally {
      setLoadingFields(false);
    }
  };

  // Extract the correct flatFields block:
  const flatFields: ApiField[] = useMemo(() => {
    if (!fields) return [];

    const byId = selectedId ? (fields as any)[String(selectedId)] : undefined;
    if (byId?.flatFields) return byId.flatFields as ApiField[];

    const firstKey = Object.keys(fields as any)[0];
    const firstBlock = firstKey ? (fields as any)[firstKey] : undefined;

    return (firstBlock?.flatFields ?? []) as ApiField[];
  }, [fields, selectedId]);

  // Required fields (and not excluded from Post Ad)
  const requiredFields = useMemo(() => {
    return flatFields.filter(
      (f) => f.isMandatory && !(f.roles ?? []).includes('exclude_from_post_an_ad')
    );
  }, [flatFields]);

  const validate = () => {
    const missing: string[] = [];
    for (const f of requiredFields) {
      const v = formValues[f.attribute];
      const empty =
        v === undefined ||
        v === null ||
        v === '' ||
        (Array.isArray(v) && v.length === 0);

      if (empty) missing.push(f.name);
    }
    return missing;
  };

  const handleSubmit = () => {
    setSubmitMsg(null);
    setSubmitError(null);

    if (!selected) {
      setSubmitError(safeLocale === 'ar' ? 'اختر فئة أولاً.' : 'Please select a category first.');
      return;
    }

    if (!fields) {
      setSubmitError(safeLocale === 'ar' ? 'اضغط "جلب الحقول" أولاً.' : 'Click "Load fields" first.');
      return;
    }

    const missing = validate();
    if (missing.length > 0) {
      setSubmitError(
        safeLocale === 'ar'
          ? `الحقول المطلوبة ناقصة: ${missing.join('، ')}`
          : `Missing required fields: ${missing.join(', ')}`
      );
      return;
    }

    // Submission is not expected to work (simulation)
    setSubmitMsg(
      safeLocale === 'ar'
        ? '✅ تم تجهيز الإعلان (محاكاة). لا يوجد إرسال فعلي.'
        : '✅ Ad prepared (simulation). No real submission.'
    );
  };

  return (
    <Layout>
      <h1 className={styles.pageTitle}>{t('postAd')}</h1>
      <p className={styles.pageSub}>
        {safeLocale === 'ar'
          ? 'اختر الفئة ثم املأ الحقول المطلوبة.'
          : 'Choose a category, then fill the required fields.'}
      </p>

      <div className={styles.shell}>
        <section className={styles.panel}>
          <h2 className={styles.stepTitle}>
            {safeLocale === 'ar' ? 'الخطوة 1: اختر الفئة' : 'Step 1: Choose category'}
          </h2>

          {loadingCats && <p className={styles.kv}>{safeLocale === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>}
          {errorCats && <p className={styles.kv}>{errorCats}</p>}

          {!loadingCats && !errorCats && (
            <div className={styles.columns}>
              <div className={styles.col}>
                <div className={styles.colHeader}>{safeLocale === 'ar' ? 'الرئيسية' : 'Main'}</div>
                <ul className={styles.list}>
                  {l1.map((c) => (
                    <li key={c.slug ?? c.name}>
                      <button
                        className={`${styles.item} ${level1?.slug === c.slug ? styles.itemActive : ''}`}
                        onClick={() => handlePickL1(c)}
                        type="button"
                      >
                        {c.name ?? c.slug}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.col}>
                <div className={styles.colHeader}>{safeLocale === 'ar' ? 'فرعي' : 'Sub'}</div>
                <ul className={styles.list}>
                  {l2.length === 0 && (
                    <p className={styles.kv} style={{ padding: 10 }}>
                      {safeLocale === 'ar' ? 'اختر فئة' : 'Pick a category'}
                    </p>
                  )}
                  {l2.map((c) => (
                    <li key={c.slug ?? c.name}>
                      <button
                        className={`${styles.item} ${level2?.slug === c.slug ? styles.itemActive : ''}`}
                        onClick={() => handlePickL2(c)}
                        type="button"
                      >
                        {c.name ?? c.slug}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.col}>
                <div className={styles.colHeader}>{safeLocale === 'ar' ? 'أدق' : 'More'}</div>
                <ul className={styles.list}>
                  {l3.length === 0 && (
                    <p className={styles.kv} style={{ padding: 10 }}>
                      {safeLocale === 'ar' ? 'اختياري' : 'Optional'}
                    </p>
                  )}
                  {l3.map((c) => (
                    <li key={c.slug ?? c.name}>
                      <button
                        className={`${styles.item} ${level3?.slug === c.slug ? styles.itemActive : ''}`}
                        onClick={() => handlePickL3(c)}
                        type="button"
                      >
                        {c.name ?? c.slug}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>

        <section className={styles.panel}>
          <h2 className={styles.stepTitle}>
            {safeLocale === 'ar' ? 'الخطوة 2: تفاصيل الإعلان' : 'Step 2: Ad details'}
          </h2>

          <p className={styles.kv}>
            {safeLocale === 'ar' ? 'الفئة المختارة:' : 'Selected category:'}{' '}
            {selected ? (
              <span className={styles.badge}>{selected.name ?? selected.slug}</span>
            ) : (
              <span className={styles.badge}>—</span>
            )}
          </p>

          <div className={styles.actions}>
            <button type="button" className={styles.btn} onClick={loadFields} disabled={!selectedSlug || loadingFields}>
              {loadingFields
                ? safeLocale === 'ar'
                  ? 'جاري...'
                  : 'Loading...'
                : safeLocale === 'ar'
                ? 'جلب الحقول'
                : 'Load fields'}
            </button>

            <button
              type="button"
              className={styles.btnSecondary}
              onClick={() => {
                setLevel1(null);
                setLevel2(null);
                setLevel3(null);
                resetFormSide();
              }}
            >
              {safeLocale === 'ar' ? 'إعادة' : 'Reset'}
            </button>
          </div>

          {errorFields && <p className={styles.kv}>{errorFields}</p>}

          {!fields && !errorFields && (
            <p className={styles.kv} style={{ marginTop: 12 }}>
              {safeLocale === 'ar'
                ? 'بعد اختيار الفئة، اضغط "جلب الحقول" لعرض نموذج ديناميكي.'
                : 'After choosing a category, click "Load fields" to display a dynamic form.'}
            </p>
          )}

          {fields && (
            <>
              <DynamicForm
                locale={safeLocale}
                fields={flatFields}
                values={formValues}
                onChange={(attr, value) => setFormValues((prev) => ({ ...prev, [attr]: value }))}
              />

              <div style={{ marginTop: 14 }}>
                <button type="button" className={styles.btn} onClick={handleSubmit}>
                  {safeLocale === 'ar' ? 'نشر الإعلان' : 'Post Ad'}
                </button>

                {submitError && (
                  <p className={styles.kv} style={{ marginTop: 10, color: '#b91c1c' }}>
                    {submitError}
                  </p>
                )}

                {submitMsg && (
                  <p className={styles.kv} style={{ marginTop: 10 }}>
                    {submitMsg}
                  </p>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </Layout>
  );
}
