# eGov Foundation — React Landing Page

## 📁 Folder Structure

```
egov-project/
├── index.html                  ← HTML entry point
├── package.json                ← Project dependencies
├── vite.config.js              ← Vite config
└── src/
    ├── index.jsx               ← React DOM render
    ├── App.jsx                 ← Root component (assembles all sections)
    │
    ├── styles/
    │   └── global.css          ← Shared button & typography styles
    │
    ├── data/
    │   └── mockData.js         ← News data, filter tabs, supporters list
    │
    └── components/
        ├── Navbar.jsx          ← Sticky navbar with mobile hamburger
        ├── Navbar.css
        │
        ├── Hero.jsx            ← Hero section with image + CTA buttons
        ├── Hero.css
        │
        ├── StatsBanner.jsx     ← Dark navy stats strip (1B+ citizens)
        ├── StatsBanner.css
        │
        ├── Features.jsx        ← Tab switcher + feature cards
        ├── Features.css
        │
        ├── About.jsx           ← Testimonial quote cards
        ├── About.css
        │
        ├── DigitPlatform.jsx   ← DIGIT platform dark section
        ├── DigitPlatform.css
        │
        ├── LatestNews.jsx      ← News grid with search + category filter
        ├── LatestNews.css
        │
        ├── Supporters.jsx      ← Supporter logos row
        ├── Supporters.css
        │
        ├── Footer.jsx          ← Footer with links + newsletter
        └── Footer.css
```

## 🚀 Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

## ⚡ Features

- ✅ **Navbar** — sticky, scroll shadow, mobile hamburger menu
- ✅ **Hero** — headline + CTA buttons + decorative image
- ✅ **Stats Banner** — animated pill cards with hover effects
- ✅ **Features** — tab switcher (Public Health, Finance, etc.) + cards
- ✅ **About** — citizen testimonial quote cards
- ✅ **DIGIT Platform** — dark section with platform description
- ✅ **Latest News** — **search bar** + **category filter tabs** + card grid
- ✅ **Supporters** — grayscale logos with hover color
- ✅ **Footer** — links, social icons, newsletter subscribe
- ✅ **Responsive** — mobile-friendly at 900px and 600px breakpoints
