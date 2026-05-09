# Anand Kumar — Folio

A bespoke, editorial-meets-industrial portfolio for a Mechanical Engineer working in
large-scale thermal power. Built with Next.js 14 (App Router), TypeScript, Tailwind
CSS, and Framer Motion.

## Run it locally

You need **Node.js 18.17 or newer**.

```bash
# 1. install dependencies (first time only)
npm install

# 2. start the dev server
npm run dev
```

Then open **http://localhost:3000** in your browser.

To produce a production build:

```bash
npm run build
npm start
```

## Project layout

```
app/
  layout.tsx              # root, fonts, metadata
  page.tsx                # composes all sections
  globals.css             # design tokens, utilities, grain overlay
  components/
    Navigation.tsx        # fixed top bar with section index
    Hero.tsx              # display-type hero + schematic ornament
    StatsBand.tsx         # marquee of headline numbers
    About.tsx             # editorial bio + pull quote + spec rail
    CurrentMandate.tsx    # 3-track deep dive on the O&M Manager role
    Journey.tsx           # 6-role career timeline
    Expertise.tsx         # 16 knowledge-area grid + 4 skill clusters
    Projects.tsx          # the three power plants
    Education.tsx         # education + NDT certifications + languages
    Interests.tsx         # focus-areas band
    Contact.tsx           # large CTA + contact grid
    Footer.tsx            # sign-off + watermark
tailwind.config.ts        # custom palette, font variables
```

## Design notes

- **Palette** — Ink (warm near-black) base, bone (cream) ink, ember (#ff4d1f)
  thermal accent, copper for bronze metallic notes.
- **Type** — Fraunces (display serif) · Manrope (body) · JetBrains Mono (technical).
- **Texture** — A faint SVG noise overlay (`body.grain`) gives the dark surface a
  paper-like feel; diagonal hatching marks the timeline section.
- **Motion** — Hero copy and section headlines reveal on enter; the stats band
  marquees indefinitely; cards highlight on hover with an ember edge.

## Editing your details

Most of what you might want to change lives in three places:

1. `app/components/Hero.tsx` — name, tagline, current role.
2. `app/components/About.tsx` — bio paragraphs and personal-detail rail.
3. `app/components/CurrentMandate.tsx` — the three responsibility tracks of the active role.
4. `app/components/Journey.tsx` — the `roles` array.
5. `app/components/Projects.tsx` — the `projects` array.
6. `app/components/Contact.tsx` — the `contacts` array.

All copy is plain TypeScript objects — no CMS required.
