import type { APIRoute, GetStaticPaths } from 'astro';
import { getProjects } from '../../lib/content';
import { shareImage } from '../../lib/share-image';
import { patternFor } from '../../lib/tiles';
import { site } from '../../site';

export const getStaticPaths: GetStaticPaths = async () => {
  const page = (path: string, title: string, footer: string, pattern: number) => ({ params: { path }, props: { title, footer, pattern } });
  return [
    page('home', site.name, site.jobTitle, 0),
    ...(await getProjects()).map(({ id, data }) => page(`projects/${id}`, data.title, `A project by ${site.name}`, patternFor(id, data.pattern))),
  ];
};

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await shareImage(props.title, props.footer, props.pattern)), { headers: { 'Content-Type': 'image/png' } });
