# 10xGrowth — Premium Multicolour Frontend

A redesigned React + Vite frontend for 10xGrowth, based on the public content and brand assets linked from [10xgrowth.com](https://www.10xgrowth.com/).

## Brand direction

The interface uses a restrained neutral canvas and the official logo's four-colour identity as accents: green, blue, red and orange. The logo itself is referenced from the official website image URL. If the website changes its asset path or blocks hotlinking, update the `LOGO` constant in `src/main.jsx` to the current official logo URL or place the approved original asset in `src/assets` and reference it locally.

## Run on Windows PowerShell

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```powershell
npm run build
npm run preview
```

## Included

- Reworked responsive design system built around the official 10xGrowth logo palette.
- Three.js hero sculpture with four logo-colour orbital rings, particles, pointer response and adaptive resizing.
- Responsive navigation, GSAP reveal motion, Lenis smooth scrolling and reduced-motion support.
- Official homepage messaging, audience groups, seven growth ecosystem services, four-step process, nature-led positioning, team roles, contact details and Prosperity Ecosystem footer.
- Interactive service explorer.
- Frontend-only Business Analyzer, 90-day Roadmap and Proposal Outline tools with copyable output.
- Floating Growth Advisor chat demo with session-only conversation history and suggested prompts.
- Contact form validation and honest demo state; it does not transmit submissions.

## Important notes

- The AI-style tools and advisor are local frontend demonstrations. No AI API is connected and no API keys are required.
- The contact form does not send or store enquiries until a backend or form provider is connected.
- The official logo and available team photos are externally hosted by 10xGrowth and require internet access. The logo has a visual text/mark fallback if its remote URL fails. Team image URLs that are not available will fall back to the card's initials treatment.
- Client names are displayed as text from the official homepage. They are not represented as verified endorsements beyond the site's public showcase.
- The nature image is a remote Unsplash image used as an illustrative editorial visual.
- Vite 4.5.14, Rollup 3.29.5 and React 18.3.1 are pinned to maintain the requested Windows-compatible toolchain. Do not use `npm audit fix --force` without reviewing the resulting version changes.
