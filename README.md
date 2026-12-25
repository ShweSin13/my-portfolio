# Shwe Sin Phoo Lwin — Portfolio

A responsive React + Vite portfolio styled with Tailwind CSS and custom CSS, with Framer Motion interactions and Lucide icons.

## Getting started

```sh
npm install
npm run dev
```

Update the profile, skills, education, and project content in `src/data/portfolioData.js`. The downloadable CV is at `public/cv.pdf`; add `profile.jpg` to `public/` to provide the optional portrait, which automatically falls back to an initials monogram. Optional education logos can be placed at `public/logos/ucsy.png`, `ncc.png`, `jlpt.png`, and `korean.png`; each card shows an icon fallback until its image is available.

## Build and deploy

```sh
npm run build
npm run preview
```

Vite uses relative asset paths so the production build works on GitHub Pages project sites as well as Vercel. Deploy the generated `dist/` directory.
