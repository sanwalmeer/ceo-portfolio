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
| Change any text, stats, projects   | `data/content.js`                       |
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
components/ui/        small reusable pieces: Button, SectionLabel, Reveal, Photo, SmoothScroll
data/content.js       ALL website text in one place
public/images/        all photos and logos
```

## Content rules

- Replace every `[PLACEHOLDER]` with real, verified information.
- Never add achievements, awards or numbers that aren't true.
- To hide a stat, award or article, set its main value to `""` or delete it.
  Sections with nothing in them (e.g. Press) hide themselves.
- Images left as `null` show a placeholder frame telling you what photo goes there.

## Not done yet

- The contact form shows a thank-you message but does **not** send emails yet.
  It will be connected later via `app/api/contact/route.js`.
