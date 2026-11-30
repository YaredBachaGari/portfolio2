# Yared Gari — Portfolio

Next.js 16 (App Router) · Tailwind CSS v4 · three.js · Framer Motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (all routes prerender as static)
```

## Where things live

| Path | What |
| --- | --- |
| `src/data/portfolio.ts` | **All content** — jobs, projects, certificates, research, socials. Edit here. |
| `src/app/globals.css` | Design tokens (colors, fonts, motion) from the redesign. |
| `src/components/hero/HeroScene.tsx` | The 3D "AI turbine" scene: data flows through a pipe, an AI-hub turbine refines it and powers orbiting businesses (plain three.js). Press & hold to boost. |
| `src/components/hero/HeroVisual.tsx` | Hero card around the scene: industry list, live event log, visibility/reduced-motion handling. |
| `public/` | Résumé PDF, certificate, project and research images (from the previous portfolio). |
| `resume/resume.html` | Source for `public/ResumeYared.pdf`. Edit it alongside `src/data/portfolio.ts`, then run `npm run resume` (needs Chrome or Edge). |
| `src/data/smallBusiness.ts` | Content for the "AI help for small businesses" section. Case studies and testimonials stay hidden until filled in. |
| `design/` | The original redesign file, for reference. |

## Notes

- The 3D scene uses three.js directly rather than React Three Fiber: R3F's bundled
  reconciler does not render on the React canary that Next 16.4 ships.
- The scene pauses when off-screen or in a background tab, and renders a single
  still frame when the visitor prefers reduced motion. All Framer Motion animations
  also respect `prefers-reduced-motion`.
- The contact form has no backend: on submit it opens the visitor's email app with
  the message pre-filled to the address in `profile.email`.
- `/contactme` (the old site's route) redirects to `/contact`.
