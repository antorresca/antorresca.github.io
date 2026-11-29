import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/ui';

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export async function getProjects(lang: Lang) {
  const entries = await getCollection(
    'projects',
    (e) => e.id.startsWith(`${lang}/`) && !e.data.draft,
  );
  return entries.sort(byOrder);
}

export async function getPublications(lang: Lang) {
  const entries = await getCollection(
    'publications',
    (e) => e.id.startsWith(`${lang}/`) && !e.data.draft,
  );
  return entries.sort(byOrder);
}
