import styles from './DynamicForm.module.css';

type Choice = {
  value: string;
  label?: string;
  label_l1?: string; // often Arabic label
};

export type ApiField = {
  id: number;
  attribute: string;
  name: string;
  valueType: 'string' | 'float' | 'enum' | string;
  filterType?: 'single_choice' | 'multiple_choice' | 'range' | string;
  isMandatory?: boolean;
  roles?: string[];
  choices?: Choice[];
  minValue?: number | null;
  maxValue?: number | null;
  minLength?: number | null;
  maxLength?: number | null;
  state?: string;
  displayPriority?: number;
};

type Props = {
  locale: 'en' | 'ar';
  fields: ApiField[];
  values: Record<string, any>;
  onChange: (attribute: string, value: any) => void;
};

function isExcluded(f: ApiField) {
  return (f.roles ?? []).includes('exclude_from_post_an_ad');
}

function choiceLabel(c: Choice, locale: 'en' | 'ar') {
  if (locale === 'ar') return c.label_l1 ?? c.label ?? c.value;
  return c.label ?? c.value;
}

export function DynamicForm({ locale, fields, values, onChange }: Props) {
  const usable = fields
    .filter((f) => (f.state ? f.state === 'active' : true))
    .filter((f) => !isExcluded(f))
    .sort((a, b) => (a.displayPriority ?? 9999) - (b.displayPriority ?? 9999));

  return (
    <div className={styles.form}>
      {usable.map((f) => {
        const label = locale === 'ar' ? `${f.name}` : f.name;
        const required = f.isMandatory ? ' *' : '';

        // ENUM (single)
        if (f.valueType === 'enum' && f.filterType === 'single_choice') {
          const v = values[f.attribute] ?? '';
          return (
            <div key={f.id} className={styles.row}>
              <label className={styles.label}>
                {label}
                <span className={styles.req}>{required}</span>
              </label>

              <select
                className={styles.select}
                value={v}
                onChange={(e) => onChange(f.attribute, e.target.value)}
              >
                <option value="">{locale === 'ar' ? 'اختر...' : 'Select...'}</option>
                {(f.choices ?? []).map((c) => (
                  <option key={c.value} value={c.value}>
                    {choiceLabel(c, locale)}
                  </option>
                ))}
              </select>
            </div>
          );
        }

        // ENUM (multiple)
        if (f.valueType === 'enum' && f.filterType === 'multiple_choice') {
          const v: string[] = Array.isArray(values[f.attribute]) ? values[f.attribute] : [];
          return (
            <div key={f.id} className={styles.row}>
              <label className={styles.label}>
                {label}
                <span className={styles.req}>{required}</span>
              </label>

              <div className={styles.checkGrid}>
                {(f.choices ?? []).map((c) => {
                  const checked = v.includes(c.value);
                  return (
                    <label key={c.value} className={styles.checkItem}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          const next = checked ? v.filter((x) => x !== c.value) : [...v, c.value];
                          onChange(f.attribute, next);
                        }}
                      />
                      <span>{choiceLabel(c, locale)}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        }

        // NUMBER (float/range)
        if (f.valueType === 'float' || f.filterType === 'range') {
          const v = values[f.attribute] ?? '';
          return (
            <div key={f.id} className={styles.row}>
              <label className={styles.label}>
                {label}
                <span className={styles.req}>{required}</span>
              </label>

              <input
                className={styles.input}
                type="number"
                value={v}
                min={f.minValue ?? undefined}
                max={f.maxValue ?? undefined}
                onChange={(e) => onChange(f.attribute, e.target.value === '' ? '' : Number(e.target.value))}
                placeholder={locale === 'ar' ? 'أدخل رقم...' : 'Enter number...'}
              />
            </div>
          );
        }

        // TEXT (string / fallback)
        const v = values[f.attribute] ?? '';
        return (
          <div key={f.id} className={styles.row}>
            <label className={styles.label}>
              {label}
              <span className={styles.req}>{required}</span>
            </label>

            <input
              className={styles.input}
              type="text"
              value={v}
              maxLength={f.maxLength ?? undefined}
              onChange={(e) => onChange(f.attribute, e.target.value)}
              placeholder={locale === 'ar' ? 'أدخل نص...' : 'Enter text...'}
            />
          </div>
        );
      })}
    </div>
  );
}
