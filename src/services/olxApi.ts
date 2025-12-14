export async function fetchCategories() {
  const r = await fetch('/api/olx/categories');
  if (!r.ok) throw new Error('Failed to fetch categories');
  return r.json();
}

export async function fetchCategoryFields(categorySlug: string) {
  const r = await fetch(`/api/olx/categoryFields?categorySlugs=${encodeURIComponent(categorySlug)}`);
  if (!r.ok) throw new Error('Failed to fetch category fields');
  return r.json();
}
