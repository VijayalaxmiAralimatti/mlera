# MLera — Landing Page

> A modern, production-ready landing page for **MLera** — a structured Machine Learning teaching platform developed under **IDRP, IIIT Dharwad**.

---

## Live Demo

🚀 **[View Live on Vercel →](https://mlera-landing.vercel.app)** *(deploy your own — see instructions below)*

---

## Tech Stack

| Technology | Version | Why |
|---|---|---|
| **Next.js** | 14 (App Router) | File-based routing, server components, Vercel-native deploy |
| **React** | 18 | Component model, hooks-based state |
| **Tailwind CSS** | 3.4 | Utility-first, rapid consistent styling, zero runtime CSS |
| **Framer Motion** | 11 | Production-grade animations with declarative API |
| **Inter** (Google Fonts) | — | Clean, legible SaaS-standard typeface |

No build tools beyond what Next.js provides. No UI kit dependencies (no MUI, no Chakra, no Radix). Pure Tailwind.

---

## Project Structure

```
mlera-landing/
├── app/
│   ├── layout.js          # Root layout, metadata, font import
│   ├── page.js            # Page composition — assembles all sections
│   └── globals.css        # Tailwind directives + custom utilities
├── components/
│   ├── Header.jsx         # Sticky nav with scroll detection + mobile menu
│   ├── Hero.jsx           # Full-screen hero with mock dashboard card
│   ├── About.jsx          # Problem statement + who it's for
│   ├── Features.jsx       # 4-card feature grid
│   ├── HowItWorks.jsx     # 3-step learn/practice/build timeline
│   ├── ProductShowcase.jsx # Full dashboard UI mock
│   ├── StudentProjects.jsx # 3 project cards as social proof
│   ├── CTA.jsx            # Final conversion section
│   └── Footer.jsx         # Links + copyright
├── public/
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## Design Decisions

### Light Theme
Chose a white/off-white base (`#ffffff`, `#f8faff`) with indigo/violet accents because:
- SaaS products signal trustworthiness through clean, minimal surfaces
- Light themes improve legibility for educational content
- Indigo is the standard "serious but approachable" tech color — familiar from tools like Notion, Linear, and Vercel

### Typography
**Inter** at multiple weights (400–900). Heavy weights (`font-black`) for headings create visual hierarchy without needing extra size. Headings use `text-balance` for natural wrapping.

### Spacing & Layout
Generous whitespace (`py-20 md:py-28` per section) prevents cognitive overload. Max-width of `7xl` (80rem) keeps content readable on ultrawide screens.

### Component Architecture
Every section is a self-contained component. Scroll-triggered animations use Framer Motion's `useInView` hook with `once: true` — animations fire once on entry, then stay visible (no re-triggering on scroll-up).

### Mock Dashboard (Hero + Showcase)
Instead of a stock photo or abstract blob, the hero uses a *real-feeling* UI mock of the MLera learning interface — showing actual lesson content, progress tracking, and the lexicon sidebar. This communicates the product's value better than any illustration.

### No External Icon Library
All icons are inline SVGs from Heroicons (MIT). Zero dependency overhead, zero layout shift, perfect tree-shaking.

---

## Animations

| Location | Animation | Library |
|---|---|---|
| Header | Slide-down fade-in on mount | Framer Motion |
| Hero text | Staggered fade-up (title → subtitle → CTA) | Framer Motion |
| Hero product card | Float loop + badge slide-in | Framer Motion CSS |
| Feature cards | Scroll-triggered fade-up + hover lift | Framer Motion |
| How It Works steps | Staggered scroll reveal per step | Framer Motion |
| Product Showcase | Scale + fade on scroll entry | Framer Motion |
| Progress bar (mock) | Width animate from 0→64% on mount | Framer Motion |
| CTA section | Scale + fade on scroll entry | Framer Motion |

All animations are `prefers-reduced-motion` safe (Framer Motion respects this automatically).

---

## Bonus: Product Positioning Improvements

### 1. Reframe from "Platform" to "Learning GPS"
MLera's current value prop competes in a crowded "online learning" space. A sharper angle: **"Your ML Learning GPS — always knows where you are, what's next, and why."** This metaphor instantly communicates structure + guidance without needing to explain features. It's distinctive and memorable.

### 2. Lead with the Outcome, Not the Feature
Instead of "Structured learning paths," lead with what learners walk away with: **"Go from zero to your first deployed ML model in 30 days."** Outcome-first messaging converts better because learners care about the destination, not the road (even if the road is what makes MLera special).

---

## Bonus: One Extra Section for Higher Conversion

### "Your Learning Roadmap Preview" Section
Add an interactive **visual path explorer** between the Features section and How It Works. Show the actual path tree: 
- Path 1: ML Foundations → Path 2: Supervised Learning → Path 3: Unsupervised... 

Let visitors click a path to see its lessons in a popover. This does two things:
1. **Reduces uncertainty** — the #1 reason people don't sign up is not knowing what they're getting
2. **Creates micro-commitment** — once someone clicks a path and gets excited, they're already engaged

---

## Setup Instructions

### Prerequisites
- Node.js 18+ ([download](https://nodejs.org))
- npm or yarn

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/mlera-landing.git
cd mlera-landing

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open in browser
# → http://localhost:3000
```

### Production Build

```bash
npm run build
npm run start
```

---

## Deployment on Vercel

### Option 1 — Vercel CLI (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project root
vercel

# Follow the prompts:
# - Link to existing project or create new
# - Framework: Next.js (auto-detected)
# - No environment variables needed
```

### Option 2 — GitHub + Vercel Dashboard

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repo
4. Framework is **auto-detected as Next.js**
5. Click **Deploy** — live in ~60 seconds

No environment variables required. No backend. No database.

---

## Accessibility

- All interactive elements have `focus:ring` styles
- Images/icons use `aria-label` or `aria-hidden` appropriately
- Semantic HTML5 elements: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`, `<aside>`
- Color contrast meets WCAG AA for all text/background pairs
- Mobile menu uses `aria-expanded` state

---

## Performance Notes

- No external CSS runtime (Tailwind purges unused classes)
- Fonts preloaded via `<link rel="preconnect">`  
- Animations only trigger in viewport (no off-screen computation)
- All SVG icons are inline (no network requests)

---

*Built with ❤️ for the MLera team — IDRP, IIIT Dharwad*
