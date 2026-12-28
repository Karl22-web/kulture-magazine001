import rss from "@astrojs/rss";
import { getPublishedArticles, getSettings } from "../lib/content";

export async function GET(context) {
	const settings = await getSettings();
	const articles = await getPublishedArticles();
	return rss({
		title: settings.title,
		description: settings.tagline,
		site: context.site,
		items: articles.map((a) => ({
			title: a.data.title,
			description: a.data.description,
			pubDate: a.data.date,
			link: `/articles/${a.id}/`,
		})),
	});
}
