# Shruti Khetade — Portfolio (v2)

Floral, spring-themed UX portfolio built with **Vite + React**. The landing page is a simple,
recruiter-friendly portfolio; **Park Mode** (`/parks`) will become the 3D gamified version where
each case study is a national park with trails and passport stamps.

> The previous Create React App version is preserved on the `legacy-v1-cra` branch and the `v1-cra` tag.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

## Where to edit content
| What | File |
| --- | --- |
| Name, headline, headshot path | `src/data/site.js` |
| Case studies (order, summaries, stamps) | `src/data/projects.js` |
| Experience, teaching, education, skills, contact links | `src/data/resume.js` |
| Colors and styles | `src/styles.css` (palette at the top) |
| Painted flowers & plants (Shruti's artwork) | `public/art/*.webp`, placed via `src/components/Art.jsx` |

- **Headshot:** add `public/headshot.jpg`, then set `photo: '/headshot.jpg'` in `src/data/site.js`.
- **Resume:** add `public/Shruti_Khetade_Resume.pdf`.
- **Analytics:** create a free site at goatcounter.com and put its code in `goatcounter` in `src/data/site.js`. Page views and resume downloads are counted; no cookies.

## Palette
Main `#9C528B` plum, `#A1C349` green · Secondary `#EE6352` coral, `#66C7F4` sky · Highlight `#DBD56E`.
Brand colors are used for fills and art; darker shades of each (`--*-700`, `--plum-900`) are used
for text so everything meets WCAG AA contrast.

## Deploy (Netlify)
Connect this repo in Netlify → build command `npm run build`, publish directory `dist`
(already set in `netlify.toml`, which also handles client-side routes and allows embedding in Framer).
