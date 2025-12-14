import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const categorySlugs = req.query.categorySlugs;

  if (!categorySlugs || typeof categorySlugs !== 'string') {
    return res.status(400).json({ message: 'categorySlugs is required' });
  }

  const params = new URLSearchParams({
    categorySlugs,
    includeChildCategories: 'true',
    splitByCategoryIDs: 'true',
    flatChoices: 'true',
    groupChoicesBySection: 'true',
    flat: 'true',
  });

  try {
    const url = `https://www.olx.com.lb/api/categoryFields?${params.toString()}`;
    const r = await fetch(url);
    if (!r.ok) return res.status(r.status).json({ message: 'Failed to fetch category fields' });

    const data = await r.json();
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    return res.status(200).json(data);
  } catch {
    return res.status(500).json({ message: 'Server error' });
  }
}
