export type TopCategoryKey =
  | 'vehicles'
  | 'properties'
  | 'mobiles'
  | 'electronics'
  | 'furniture'
  | 'business'
  | 'kids'
  | 'sports'
  | 'hobbies'
  | 'jobs'
  | 'fashion'
  | 'services';

export const TOP_CATEGORIES: { key: TopCategoryKey; label: { en: string; ar: string } }[] = [
  { key: 'vehicles', label: { en: 'Vehicles', ar: 'مركبات' } },
  { key: 'properties', label: { en: 'Properties', ar: 'عقارات' } },
  { key: 'mobiles', label: { en: 'Mobiles & Accessories', ar: 'موبايلات وإكسسوارات' } },
  { key: 'electronics', label: { en: 'Electronics & Appliances', ar: 'إلكترونيات وأجهزة' } },
  { key: 'furniture', label: { en: 'Furniture & Decor', ar: 'أثاث وديكور' } },
  { key: 'business', label: { en: 'Businesses & Industrial', ar: 'أعمال وصناعي' } },
  { key: 'kids', label: { en: 'Kids & Babies', ar: 'أطفال ورضّع' } },
  { key: 'sports', label: { en: 'Sports & Equipment', ar: 'رياضة ومعدات' } },
  { key: 'hobbies', label: { en: 'Hobbies', ar: 'هوايات' } },
  { key: 'jobs', label: { en: 'Jobs', ar: 'وظائف' } },
  { key: 'fashion', label: { en: 'Fashion & Beauty', ar: 'موضة وجمال' } },
  { key: 'services', label: { en: 'Services', ar: 'خدمات' } },
];
