import fs from 'node:fs';
import path from 'node:path';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TAGS } from './site';
import { checkContentFolder, checkContentPlaces, checkSiteSettings } from './lib/check-content';
import { parseYouTube } from './lib/youtube';

// Stops the build with a plain-English message if an article or video file is named or written in a way
// that would otherwise be skipped silently or published with the wrong date.
checkContentPlaces();
checkSiteSettings();
checkContentFolder('src/content/writing');
checkContentFolder('src/content/videos');
checkContentFolder('src/content/newsletter');
checkContentFolder('src/content/pages');

// A topic may be typed in any capitalization ("crypto"), and is stored the way it is spelled in src/site.ts.
const findTopic = (value: string) => TAGS.find((tag) => tag.toLowerCase() === value.trim().toLowerCase());
const topic = z
  .string()
  .refine((value) => findTopic(value) !== undefined, {
    error: (issue) => `"${String(issue.input)}" is not a topic on this site. Use only: ${TAGS.join(', ')}.`,
  })
  .transform((value) => findTopic(value)!);

// Every article is a Markdown file in src/content/writing/. The block of settings at the very top of each
// file (between the two lines of dashes) must follow the rules below, or the site will refuse to build
// and say which file and which field needs fixing.
// The optional status lines: whether the piece is a draft, forthcoming, or published, and when each stage happened.
const STATUSES = ['draft', 'forthcoming', 'published'] as const;
const optionalDate = (name: string) =>
  z.coerce.date({ error: `${name} must be a date written as year-month-day, for example: ${name}: 2026-03-01` }).optional();
// A web address in quotation marks. A file uploaded to the public folder (starting with a slash) is also allowed when `orFile` is set.
const webAddress = (name: string, orFile = false) =>
  z
    .string({ error: `${name} must be a web address in quotation marks, for example: ${name}: "https://example.com/file.pdf"` })
    .trim()
    .refine((value) => /^https:\/\/[^\s"'<>]+$/.test(value) || (orFile && /^\/[^\s"'<>]+$/.test(value)), {
      error: orFile
        ? `${name} must be a full web address starting with https:// (or a file in public/ starting with a slash, such as /my-article.pdf), with no spaces.`
        : `${name} must be a full web address starting with https://, with no spaces.`,
    })
    // A file in the public folder has to be there, or the link on the page would lead nowhere.
    .refine((value) => !orFile || !value.startsWith('/') || fs.existsSync(path.join(process.cwd(), 'public', value.split(/[?#]/)[0])), {
      error: (issue) =>
        `${name} points to ${String(issue.input)}, but no such file is in the public folder. Upload the file to the public folder first (the address does not include the word public), or use a full https:// address.`,
    })
    .optional();

const writing = defineCollection({
  // Files whose names start with an underscore (like _template.md) are never published.
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/writing' }),
  schema: z
    .object({
      title: z
        .string({ error: 'Add a title line at the top of the file, for example: title: "My article"' })
        .trim()
        .min(1, { error: 'The title line is empty. Write the title between the quotation marks.' }),
      date: z.coerce.date({ error: 'Add a date line at the top of the file, for example: date: 2026-10-12' }),
      description: z
        .string({ error: 'Add a description line at the top of the file, for example: description: "One or two sentences."' })
        .trim()
        .min(1, { error: 'The description line is empty. Write one or two sentences between the quotation marks.' }),
      tags: z
        .preprocess(
          (value) => (typeof value === 'string' ? value.split(',').map((item) => item.trim()).filter(Boolean) : value), // tags: Law, Crypto
          z
            .array(topic, { error: 'Add a tags line at the top of the file, for example: tags: [Law]' })
            .min(1, { error: 'Add at least one topic, for example: tags: [Law]' }),
        )
        .transform((tags) => [...new Set(tags)]),
      draft: z.boolean({ error: 'draft must be true or false, with no quotation marks' }).default(false), // true = keep it unpublished while you write
      featured: z.boolean({ error: 'featured must be true or false, with no quotation marks' }).default(false), // true = shown as a large panel on the Home page and the Writing page
      kicker: z.string().optional(), // a short line above the title (article page and featured panels), for example: Forthcoming in the Fordham Journal
      note: z.string().trim().min(1, { error: 'The note line is empty. Write the note between quotation marks, or delete the whole note line.' }).optional(), // a short note shown in orange italics on the article's panels (Home and Writing pages) and under its title, for example an award
      subtitle: z.string().trim().min(1, { error: 'The subtitle line is empty. Write the subtitle between quotation marks, or delete the whole subtitle line.' }).optional(), // an italic line under the title, instead of the description
      byline: z.string().trim().min(1, { error: 'The byline line is empty. Write the authors between quotation marks, or delete the whole byline line.' }).optional(), // the authors, in small capitals under the title
      format: z.string().trim().min(1, { error: 'The format line is empty. Write the format between quotation marks, or delete the whole format line.' }).optional(), // replaces "N min read" in lists and under the title, for example: Paper, video, and interactive simulator
      cardLabel: z.string().trim().min(1, { error: 'The cardLabel line is empty. Write the label between quotation marks, or delete the whole cardLabel line.' }).optional(), // replaces "N min read" on the article's card in lists only (the article page keeps its reading time), for example: Law review note
      status: z
        .preprocess((value) => (typeof value === 'string' ? value.trim().toLowerCase() : value), z.enum(STATUSES, { error: `status must be one of: ${STATUSES.join(', ')}` }))
        .optional(), // shows a small label (Draft, Forthcoming, Published) beside the dates
      draftDate: optionalDate('draftDate'), // when the draft was written, shown as "Draft of March 1, 2026"
      updatedDate: optionalDate('updatedDate'), // when the piece was last revised, shown as "Updated ..."
      citation: z.string().trim().min(1, { error: 'The citation line is empty. Write the full citation between quotation marks, or delete the line.' }).optional(), // replaces the automatic citation; *asterisks* make italics
      pdf: webAddress('pdf', true), // adds a "Download PDF" link
      ssrn: webAddress('ssrn'), // adds an "SSRN" link
    })
    // Each date is checked against the others, so a page never shows dates that contradict each other.
    .refine((data) => !data.draftDate || data.draftDate <= data.date, {
      path: ['draftDate'],
      error: 'draftDate is after date. The draft must be written before the date the piece is posted (date).',
    })
    .refine((data) => !data.updatedDate || data.updatedDate >= data.date, {
      path: ['updatedDate'],
      error: 'updatedDate is before date. A revision cannot come before the date the piece was posted (date).',
    }),
});

// Every weekly newsletter issue is a Markdown file in src/content/newsletter/. It is shown under Writing, in its own
// section, and has the same settings as an article, plus an optional issue number (otherwise issues are counted by date).
const newsletter = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/newsletter' }),
  schema: z.object({
    title: z
      .string({ error: 'Add a title line at the top of the file, for example: title: "This week: stablecoins"' })
      .trim()
      .min(1, { error: 'The title line is empty. Write the title between the quotation marks.' }),
    date: z.coerce.date({ error: 'Add a date line at the top of the file, for example: date: 2026-10-20' }),
    description: z
      .string({ error: 'Add a description line at the top of the file, for example: description: "One sentence on this issue."' })
      .trim()
      .min(1, { error: 'The description line is empty. Write one sentence between the quotation marks.' }),
    // issue: 0 marks a welcome post that is not a numbered issue; the first weekly issue is then Issue 1.
    issue: z.coerce.number({ error: 'issue must be a number, for example: issue: 3' }).int().nonnegative({ error: 'issue cannot be below 0. Use issue: 0 for a welcome post, or a number such as issue: 3.' }).optional(),
    tags: z
      .preprocess(
        (value) => (typeof value === 'string' ? value.split(',').map((item) => item.trim()).filter(Boolean) : value),
        z.array(topic, { error: 'tags must be a list of topics in square brackets, for example: tags: [Law]' }),
      )
      .default([])
      .transform((tags) => [...new Set(tags)]),
    draft: z.boolean({ error: 'draft must be true or false, with no quotation marks' }).default(false),
  }),
});

// Every video is a small Markdown file in src/content/videos/ with the YouTube link in its settings block.
const videos = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/videos' }),
  schema: z.object({
    title: z.string({ error: 'Add a title line at the top of the file, for example: title: "My video"' }),
    date: z.coerce.date({ error: 'Add a date line at the top of the file, for example: date: 2026-10-12' }),
    url: z
      .string({ error: 'Add a url line at the top of the file, for example: url: https://youtu.be/abc123XYZ_0' })
      .refine((value) => parseYouTube(value) !== undefined, {
        error: 'That is not a link to a single YouTube video. Copy the address from YouTube\'s Share button, for example: https://youtu.be/abc123XYZ_0',
      }),
    description: z.string().optional(),
    credit: z.string().optional(), // for a video by someone else: who made it and when, shown instead of the date
    group: z.string().optional(), // a heading to list the video under on the Videos page
    draft: z.boolean({ error: 'draft must be true or false, with no quotation marks' }).default(false),
  }),
});

// Ordinary pages written in Markdown: the About page (about.md) and the top of the Home page (home.md).
// The extra lines are only used by home.md (and "updated" by now.md).
const pages = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/pages' }),
  // strictObject: a misspelled setting (such as "buttonlink") stops the build instead of being ignored.
  schema: z.strictObject({
    title: z.string(),
    description: z.string(),
    startShort: z.boolean({ error: 'startShort must be true or false, with no quotation marks' }).optional(), // about.md only: false shows the whole bio at once instead of the short version first
    // now.md only: the month shown as "Updated ...". A date typed as 2026-11-15 is shown as "November 2026"; an empty line shows nothing.
    updated: z
      .union([z.string(), z.date()])
      .nullish()
      .transform((value) => {
        if (value == null) return undefined;
        if (value instanceof Date) return value.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
        return value.trim() || undefined;
      }),
    eyebrow: z.string().optional(), // the small line above the big headline
    headline: z.string().optional(), // the big headline
    buttonText: z.string().optional(), // the main button
    buttonLink: z.string().optional(),
    linkText: z.string().optional(), // the quieter link beside the button
    linkLink: z.string().optional(),
    thirdText: z.string().optional(), // a second quiet link, after the first (for example Resume)
    thirdLink: z.string().optional(),
    // home.md only: the small row of recognitions between the introduction and the selected writing. Each has text and, optionally, a link.
    recognition: z.array(z.strictObject({ text: z.string(), href: z.string().optional() })).optional(),
    credentials: z.array(z.object({ label: z.string(), text: z.string() })).optional(), // the row under the headline
    // experience.md only: the lists on the Experience page. Each group (Education, Experience, ...) has entries.
    groups: z
      .array(
        z.strictObject({
          heading: z.string({ error: 'Each group on the Experience page needs a heading line, for example: heading: "Experience"' }),
          entries: z.array(
            z.strictObject({
              name: z.string({ error: 'Each entry needs a name line (the organization or the school), for example: name: "Fordham University School of Law"' }),
              href: z.string().optional(), // makes the name a link
              role: z.string().optional(), // the position or degree, shown under the name
              place: z.string().optional(),
              dates: z.string().optional(), // shown in the left column
              points: z.array(z.string()).optional(), // the bullet points
            }),
            { error: 'Each group needs a list of entries (the lines that start with a dash under "entries:").' },
          ),
        }),
      )
      .optional(),
    // experience.md only: short lines at the end, such as Certifications, Skills and Interests.
    details: z.array(z.strictObject({ label: z.string(), text: z.string() })).optional(),
    // home.md only: the quotation in the full-width color band. Delete the quote line (or leave it empty) to hide the band.
    quote: z.string().trim().optional(),
    quoteTitle: z.string().trim().optional(), // the piece it comes from, shown in italics and linked
    quoteLink: z.string().trim().optional(), // where that piece is on this site, for example /writing/newsletter/2026-11-23/
    quoteDate: z.string().trim().optional(), // shown after the title, for example November 23, 2026
  }).superRefine((data, context) => {
    if (data.quote && !(data.quoteTitle && data.quoteLink)) {
      context.addIssue({ code: 'custom', message: 'A quote needs the piece it comes from. Add a quoteTitle line (its title) and a quoteLink line (its address on this site, such as /writing/newsletter/2026-11-23/), or delete the quote line.' });
    }
  }),
});

export const collections = { writing, newsletter, videos, pages };
