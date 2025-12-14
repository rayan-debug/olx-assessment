import { HOME_ADS, type AdCard, type HomeCategory } from '@/data/homeAds';

const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

const PER_PAGE = 6;

export async function getHomeInitial() {
  await delay(150); 
  const initial = (cat: HomeCategory) => {
    const all = HOME_ADS.filter((a) => a.category === cat);
    const items = all.slice(0, PER_PAGE);
    return { items, hasMore: all.length > items.length };
  };

  const cars = initial('cars');
  const apartments = initial('apartments');
  const mobiles = initial('mobiles');

  return {
    ads: [...cars.items, ...apartments.items, ...mobiles.items],
    hasMore: {
      cars: cars.hasMore,
      apartments: apartments.hasMore,
      mobiles: mobiles.hasMore,
    },
    perPage: PER_PAGE,
  };
}

export async function getMoreAds(category: HomeCategory, page: number, perPage: number) {
  await delay(700); //  (Promises)
  const all = HOME_ADS.filter((a) => a.category === category);

  const start = page * perPage;
  const items = all.slice(start, start + perPage);
  const hasMore = start + perPage < all.length;

  return { items, hasMore };
}
