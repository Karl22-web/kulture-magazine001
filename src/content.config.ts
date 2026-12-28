import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

// Content is edited in the v0-cms dashboard and stored in `.v0-cms/`.
// Keep these schemas in sync with `v0-cms.config.ts`.
const fromCms = (collection: string) =>
	glob({ base: `./.v0-cms/${collection}`, pattern: "**/*.md" });

const articles = defineCollection({
	loader: fromCms("articles"),
	schema: z.object({
		title: z.string(),
		kicker: z.string().optional(),
		description: z.string(),
		date: z.coerce.date(),
		status: z.enum(["draft", "published"]).default("draft"),
		featured: z.boolean().default(false),
		image: z.string(),
		pages: z.array(z.string()).default([]),
		tags: z.array(z.string()).optional(),
		author: z.string().optional(),
		link: z.string().url().optional(),
	}),
});

const galleries = defineCollection({
	loader: fromCms("galleries"),
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
		placement: z.enum(["story", "lens-preview", "lens", "cue"]),
		order: z.number().default(0),
		link: z.string().url().optional(),
		images: z.array(z.object({ src: z.string(), alt: z.string() })),
	}),
});

const authors = defineCollection({
	loader: fromCms("authors"),
	schema: z.object({
		name: z.string(),
		role: z.string().optional(),
		avatar: z.string().optional(),
		cover: z.string().optional(),
		portrait: z.string().optional(),
		whatsapp: z.string().url().optional(),
	}),
});

const settings = defineCollection({
	loader: fromCms("settings"),
	schema: z.object({
		title: z.string(),
		tagline: z.string(),
		heroImage: z.string(),
		logo: z.string(),
		storyHeading: z.string(),
		storyLead: z.string(),
		storyBody: z.string(),
		storyImage: z.string(),
		storyImageSecondary: z.string(),
		lensCover: z.string(),
		grooveHeading: z.string(),
		grooveLead: z.string(),
		grooveBody: z.string(),
		grooveImage: z.string(),
		grooveLink: z.string().url().optional(),
		instagram: z.string().url(),
		twitter: z.string().url(),
		pinterest: z.string().url(),
	}),
});

export const collections = { articles, galleries, authors, settings };
