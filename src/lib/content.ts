import { getCollection, getEntry } from "astro:content";

export async function getSettings() {
	const entry = await getEntry("settings", "site");
	if (!entry) throw new Error("Missing .v0-cms/settings/site.md");
	return entry.data;
}

export async function getPublishedArticles() {
	const articles = await getCollection(
		"articles",
		({ data }) => data.status === "published",
	);
	return articles.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getGalleries(
	placement: "story" | "lens-preview" | "lens" | "cue",
) {
	const galleries = await getCollection(
		"galleries",
		({ data }) => data.placement === placement,
	);
	return galleries.sort((a, b) => a.data.order - b.data.order);
}

export function paragraphs(text: string) {
	return text
		.split(/\n\s*\n/)
		.map((p) => p.trim())
		.filter(Boolean);
}

export function formatDate(date: Date) {
	return date.toLocaleDateString("en-GB", {
		day: "numeric",
		month: "long",
		year: "numeric",
	});
}
