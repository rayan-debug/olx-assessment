export type HomeCategory = 'cars' | 'apartments' | 'mobiles';

export type AdCard = {
  id: string;
  category: HomeCategory;
  title: { en: string; ar: string };
  price: { en: string; ar: string };
  location: { en: string; ar: string };
  time?: { en: string; ar: string };
  imageUrl?: string;
};

const locations = [
  { en: 'Beirut', ar: 'بيروت' },
  { en: 'Tripoli', ar: 'طرابلس' },
  { en: 'Jounieh', ar: 'جونية' },
  { en: 'Saida', ar: 'صيدا' },
  { en: 'Zahle', ar: 'زحلة' },
  { en: 'Mount Lebanon', ar: 'جبل لبنان' },
];

const times = [
  { en: 'Today', ar: 'اليوم' },
  { en: 'Yesterday', ar: 'أمس' },
  { en: '2 days ago', ar: 'منذ يومين' },
  { en: '3 days ago', ar: 'منذ 3 أيام' },
];

const pick = <T,>(arr: T[], i: number) => arr[i % arr.length];

const make = (a: Omit<AdCard, 'id'>, id: string): AdCard => ({ ...a, id });

export const HOME_ADS: AdCard[] = [
  // ===== Cars (12) =====
  ...Array.from({ length: 12 }).map((_, i) => {
    const loc = pick(locations, i);
    const time = pick(times, i);
    const modelEn = ['Toyota Corolla', 'Hyundai Elantra', 'Kia Sportage', 'BMW 320i', 'Mercedes C200', 'Honda Civic'][i % 6];
    const modelAr = ['تويوتا كورولا', 'هيونداي إلنترا', 'كيا سبورتاج', 'بي إم دبليو 320i', 'مرسيدس C200', 'هوندا سيفيك'][i % 6];
    const year = 2010 + (i % 10);
    const priceNum = 5500 + i * 450;

    return make(
      {
        category: 'cars',
        title: { en: `${modelEn} ${year}`, ar: `${modelAr} ${year}` },
        price: { en: `$${priceNum.toLocaleString()}`, ar: `$${priceNum.toLocaleString()}` },
        location: loc,
        time,
        imageUrl: `https://source.unsplash.com/800x600/?car&sig=${i}`,
      },
      `car-${i + 1}`
    );
  }),

  // ===== Apartments (12) =====
  ...Array.from({ length: 12 }).map((_, i) => {
    const loc = pick(locations, i + 2);
    const time = pick(times, i + 1);
    const sqm = 80 + i * 10;
    const priceNum = 65000 + i * 7000;

    const titlesEn = [
      'Apartment for sale',
      'Sea view apartment',
      'New building apartment',
      'Spacious apartment',
      'Modern apartment',
      'Family apartment',
    ];
    const titlesAr = [
      'شقة للبيع',
      'شقة مطلة على البحر',
      'شقة في بناء جديد',
      'شقة واسعة',
      'شقة حديثة',
      'شقة مناسبة للعائلة',
    ];

    return make(
      {
        category: 'apartments',
        title: { en: `${pick(titlesEn, i)} - ${sqm}m²`, ar: `${pick(titlesAr, i)} - ${sqm}م²` },
        price: { en: `$${priceNum.toLocaleString()}`, ar: `$${priceNum.toLocaleString()}` },
        location: loc,
        time,
        imageUrl: `https://source.unsplash.com/800x600/?apartment,building&sig=${i}`,
      },
      `apt-${i + 1}`
    );
  }),

  // ===== Mobiles (12) =====
  ...Array.from({ length: 12 }).map((_, i) => {
    const loc = pick(locations, i + 1);
    const time = pick(times, i);
    const phonesEn = ['iPhone 13 Pro', 'iPhone 12', 'Samsung S22 Ultra', 'Samsung A54', 'Xiaomi Redmi Note 12', 'OnePlus 9'][i % 6];
    const phonesAr = ['آيفون 13 برو', 'آيفون 12', 'سامسونج S22 ألترا', 'سامسونج A54', 'شاومي ريدمي نوت 12', 'ون بلس 9'][i % 6];
    const gb = [64, 128, 256][i % 3];
    const priceNum = 180 + i * 35;

    return make(
      {
        category: 'mobiles',
        title: { en: `${phonesEn} ${gb}GB`, ar: `${phonesAr} ${gb}GB` },
        price: { en: `$${priceNum}`, ar: `$${priceNum}` },
        location: loc,
        time,
        imageUrl: `https://source.unsplash.com/800x600/?smartphone,mobile&sig=${i}`,
      },
      `mob-${i + 1}`
    );
  }),
];
