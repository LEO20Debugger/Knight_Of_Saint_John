# Knights of St. John International — Commandery 1016 & Laux 881

Joint website for **Knights of St. John International — Commandery 1016 & Laux 881** (Magodo, Lagos, Nigeria), built with **Next.js (App Router)** and **TypeScript**.

## Folder Structure

```text
├── public/
│   └── images/              # Brand logo, hero photography & patron saint artwork
├── src/
│   ├── app/                 # Next.js App Router pages & root layout
│   │   ├── about/
│   │   ├── activities/
│   │   ├── commandery-1016/
│   │   ├── contact/
│   │   ├── faith-family/
│   │   ├── gallery/
│   │   ├── join/
│   │   ├── laux-881/
│   │   ├── mission-values/
│   │   ├── news-events/
│   │   ├── privacy/
│   │   ├── the-order/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── forms/           # ExpressInterestForm, ContactForm
│   │   ├── home/            # HeroSlideshow
│   │   ├── layout/          # Header, Footer, Brand, MotionRuntime
│   │   ├── sections/        # PageHero, PatronSaintSection, JoinCtaBand, UnitProfileTemplate, Filterable grids
│   │   └── ui/              # Icons, SplitHeading, UnitFilterBar, FaqAccordion, PendingNote
│   ├── data/                # Structured content & navigation data
│   └── styles/              # Modular CSS (tokens, base, buttons, header, hero, components, footer, animations)
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```

## Deployment

- **Vercel (recommended for Next.js):** Push this repository to GitHub and import it at [vercel.com/new](https://vercel.com/new) for automatic builds and previews.
- **GitHub Pages (static export):** Add `output: "export"` to `next.config.ts` and deploy the generated `out/` folder via GitHub Actions.
