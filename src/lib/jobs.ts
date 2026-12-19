import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

/** A job ad, with its texts in the page's language. `content` is the file to render for the full text. */
export type JobEntry = CollectionEntry<'jobs'> & { content?: CollectionEntry<'jobs'> | CollectionEntry<'jobsEn'> };

/** Published job ads, in the order set by `order` in each file. The file name is the page address.
 *  In English, the texts come from src/content/jobs-en/ where a file with the same name exists. */
export async function getJobs(lang: Lang = 'de'): Promise<JobEntry[]> {
  const jobs = (await getCollection('jobs'))
    .filter((job) => !job.data.draft)
    .sort((a, b) => a.data.order - b.data.order);
  if (lang === 'de') return jobs;
  const en = new Map((await getCollection('jobsEn')).map((j) => [j.id, j]));
  return jobs.map((j) => {
    const t = en.get(j.id);
    return t ? { ...j, data: { ...j.data, ...t.data }, body: t.body, content: t } : j;
  });
}
