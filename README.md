# CEO Portfolio — "The Monograph"

A premium personal website for a Real Estate Founder / CEO, built with
Next.js, Tailwind CSS, GSAP (animations) and Lenis (smooth scrolling).

## Run it on your computer

```bash
npm install     # first time only
npm run dev     # then open http://localhost:3000
```

To build the final production version: `npm run build` and then `npm start`.

## Where things are

| I want to…                         | Open this file                          |
| ---------------------------------- | --------------------------------------- |
| Change any text, stats, projects, menu, events, video | `data/content.js`          |
| Add photos                         | put them in `public/images/`, then set the path in `data/content.js` |
| Change colors or fonts             | `app/globals.css` (colors) and `app/layout.jsx` (fonts) |
| Reorder or remove a section        | `app/page.jsx`                          |
| Edit one section's design          | `components/sections/<SectionName>.jsx` |
| Edit the menu or footer            | `components/layout/Navbar.jsx` / `Footer.jsx` |

## Folder structure

```
app/                  pages and global setup (layout, homepage, global styles)
components/layout/    Navbar and Footer (shown on every page)
components/sections/  one file per homepage section
components/ui/        small reusable pieces: Button, SectionLabel, Reveal, RevealText, Photo, VideoFeature, SmoothScroll
data/content.js       ALL website text in one place
public/images/        all photos and logos
```

## Content rules

- Replace every `[PLACEHOLDER]` with real, verified information.
- Never add achievements, awards or numbers that aren't true.
- To hide a stat, award or article, set its main value to `""` or delete it.
  Sections with nothing in them (e.g. Press) hide themselves.
- Images left as `null` show a placeholder frame telling you what photo goes there.

## Colors

Deep navy, charcoal, warm white and subtle gold — all defined once at the top of `app/globals.css`.

## Video

In `data/content.js` → `media.video.youtubeId`, paste a YouTube video ID to play it inside the Media
section. While it is empty, the play button opens the MGC YouTube channel.

## Contact form

On "Send Inquiry" the visitor's email app opens with the inquiry already written and addressed to
`site.email`. To send automatically instead (no email app), add `app/api/contact/route.js` with an
email service such as Resend.
