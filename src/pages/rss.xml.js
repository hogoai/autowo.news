import rss from '@astrojs/rss';
import { SITE } from '../consts';
import { getArticles } from '../lib/content';

export async function GET(context) {
  const entries = await getArticles();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: entries.map((e) => ({
      title: e.data.sponsored ? `[Sponsored] ${e.data.title}` : e.data.title,
      pubDate: e.data.date,
      description: e.data.description,
      link: `/news/${e.id}/`,
      categories: [e.data.category, e.data.region, ...e.data.tags],
    })),
  });
}
