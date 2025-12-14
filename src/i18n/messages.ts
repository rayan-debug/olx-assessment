export const messages = {
  en: {
    home: 'Home',
    postAd: 'Post Ad',
    ssrSubtitle: 'SSR page with mock ads from 3 categories.',
  },
  ar: {
    home: 'الرئيسية',
    postAd: 'إضافة إعلان',
    ssrSubtitle: 'صفحة SSR مع إعلانات تجريبية من 3 فئات.',
  },
} as const;

export type Locale = keyof typeof messages;
export type MessageKey = keyof typeof messages.en;
