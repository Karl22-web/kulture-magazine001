import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    articles: defineCollection({
      label: 'Articles',
      schema: z.object({
        title: z.string().min(1),
        kicker: z.string().optional(),
        description: fields.textarea(),
        date: fields.date(),
        status: z.enum(['draft', 'published']).default('draft'),
        featured: z.boolean().default(false),
        image: fields.image(),
        pages: z.array(fields.image()).default([]),
        tags: fields.tags().optional(),
        author: fields.reference('authors').optional(),
        link: fields.url().optional(),
      }),
    }),
    galleries: defineCollection({
      label: 'Galleries',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea().optional(),
        placement: z.enum(['story', 'lens-preview', 'lens', 'cue']),
        order: z.number().default(0),
        link: fields.url().optional(),
        images: z.array(
          z.object({
            src: fields.image(),
            alt: z.string().min(1),
          }),
        ),
      }),
    }),
    authors: defineCollection({
      label: 'Authors',
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        role: z.string().optional(),
        avatar: fields.image().optional(),
        cover: fields.image().optional(),
        portrait: fields.image().optional(),
        whatsapp: fields.url().optional(),
      }),
    }),
    settings: defineCollection({
      label: 'Site settings',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        tagline: z.string(),
        heroImage: fields.image(),
        logo: fields.image(),
        storyHeading: z.string(),
        storyLead: fields.textarea(),
        storyBody: fields.textarea(),
        storyImage: fields.image(),
        storyImageSecondary: fields.image(),
        lensCover: fields.image(),
        grooveHeading: z.string(),
        grooveLead: fields.textarea(),
        grooveBody: fields.textarea(),
        grooveImage: fields.image(),
        grooveLink: fields.url().optional(),
        instagram: fields.url(),
        twitter: fields.url(),
        pinterest: fields.url(),
      }),
    }),
  },
})
