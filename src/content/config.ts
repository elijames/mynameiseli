import { defineCollection, z } from 'astro:content';

const imageSchema = z.object({
  label: z.string().optional(),
  alt: z.string(),
  url: z.string(),
});

const seoSchema = z.object({
  title: z.string(),
  description: z.string(),
  metaImage: z.string().optional(),
});

const sectionSchema = z.object({
  label: z.string().optional(),
  title: z.string(),
  subtitle: z.string().optional(),
  content: z.string().optional(),
  image: imageSchema.optional(),
  cta: z.string().optional(),
  link: z.string().url().optional(),
});

const pageSchema = z.object({
  slug: z.string(),
  seo: seoSchema,
  hero: sectionSchema,
  content: z.array(sectionSchema).optional(),
});

const pages = defineCollection({
  type: 'data',
  schema: pageSchema,
});

const blogPostSchema = z.object({
  slug: z.string(),
  seo: seoSchema,
  title: z.string(),
  date: z.date(),
  byline: z.string(),
});

const blogPosts = defineCollection({
  type: 'content',
  schema: blogPostSchema,
});

const galleryItemSchema = z.object({
  seo: seoSchema,
  image: imageSchema,
  title: z.string(),
  slug: z.string(),
});

const galleryItems = defineCollection({
  type: 'content',
  schema: galleryItemSchema,
});

export type Seo = z.infer<typeof seoSchema>;
export type Image = z.infer<typeof imageSchema>;
export type Section = z.infer<typeof sectionSchema>;
export type Page = z.infer<typeof pageSchema>;
export type BlogPost = z.infer<typeof blogPostSchema>;
export type GalleryItem = z.infer<typeof galleryItemSchema>;
export const collections = { pages, blogPosts, galleryItems };
