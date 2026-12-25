import { getCollection } from 'astro:content';

const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === 'true';

export async function getProjects() {
  const projects = await getCollection('projects', ({ data }) => showDrafts || !data.draft);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getStops() {
  const stops = await getCollection('career', ({ data }) => showDrafts || !data.draft);
  return stops.sort((a, b) => a.data.order - b.data.order);
}
