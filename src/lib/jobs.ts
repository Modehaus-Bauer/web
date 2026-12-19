import { getCollection } from 'astro:content';

/** Published job ads, in the order set by `order` in each file. The file name is the page address. */
export async function getJobs() {
  return (await getCollection('jobs'))
    .filter((job) => !job.data.draft)
    .sort((a, b) => a.data.order - b.data.order);
}
