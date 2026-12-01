# maxprodigy.space

The official site of Max Prodigy, built with [Astro](https://astro.build).

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

| What | Where |
|---|---|
| Behind the Sound stories | `src/content/stories/*.md` |
| Discography, socials, videos, contact details | `src/data/site.ts` |
| Homepage | `src/pages/index.astro` |
| Story page template | `src/pages/behind-the-sound/[slug].astro` |
| Colours, type, layout | `src/styles/global.css` |
| Logo (wordmark) and fencer mark | `src/components/Wordmark.astro`, `src/components/Fencer.astro` |
| Photos, video, share images | `public/` |

## Add a new Behind the Sound story

1. Copy `src/content/stories/green-passport.md` to `src/content/stories/<song-name>.md`.
2. Update the details at the top (title, number, year, colours, photo, credits).
3. Write the story underneath. `### 01 · Label` makes the small orange label, `## Heading` the section title, `> line` the big lyric.
4. Set `next:` on the previous story so they keep linking in a loop.
5. Add a share image in `public/og/<song-name>.png` (1200 × 630).

The story page, the homepage card and the sitemap update on their own.

## Add a release

Add a row to `releases` in `src/data/site.ts`.

## Deploy

Pushes to `main` deploy automatically on Vercel.
