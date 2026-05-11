# SEOBuddy - Specification

## 1. Concept & Vision
SEOBuddy is an on-page SEO analyzer built for bloggers and creators who don't speak "SEO fluently." Paste your article or video description, get an instant score with exact, actionable fixes — not vague advice, but precise changes like "Add 'best [topic]' to your H2" or "Move keyword to first 100 words." The vibe is friendly, educational, and empowering — like having an SEO expert friend who doesn't judge your DA ignorance.

## 2. Design Language

### Aesthetic Direction
Light, airy, education-adjacent SaaS. Think Notion meets a friendly online course platform — clean whitespace, soft blue tints, clear typography, gentle interactions. Not corporate-cold, not startup-quirky. Calm clarity.

### Color Palette
- Background: `#eff6ff` (light blue tint)
- Surface: `#ffffff` (white cards/panels)
- Border: `#bfdbfe` (soft blue border)
- Primary: `#1d4ed8` (trust blue — CTAs, links)
- Secondary: `#059669` (emerald green — success accents)
- Success: `#16a34a` (green — positive scores, checkmarks)
- Text: `#1e3a8a` (deep blue — headings/body)
- Muted: `#3b82f6` (lighter blue — secondary text)

### Typography
- Font: Inter (Google Fonts)
- Headings: 700 weight, text color
- Body: 400 weight, slightly muted
- Scale: Hero H1 ~48px, section H2 ~36px, card H3 ~20px, body ~16px

### Spatial System
- Section padding: py-20 (80px vertical)
- Card padding: p-6 (24px)
- Grid gap: gap-6 (24px)
- Border radius: rounded-xl (12px) for cards, rounded-lg (8px) for inputs/buttons

### Motion Philosophy
- Subtle entrance animations on scroll (fade-up)
- Button hover: scale(1.02) + shadow lift
- Scoring animation: number counter 0→score over 800ms
- Checklist items: staggered reveal 100ms apart
- No jarring transitions

## 3. Layout & Structure

### NavBar (sticky)
Logo "SEOBuddy" | Features | Pricing | Login | [Try Free CTA button]

### Hero Section
- Headline: "Publish with confidence. Get ranked."
- Sub: "SEOBuddy instantly analyzes your content and gives you exact fixes — no SEO degree required."
- CTA: [Try the Analyzer] + [See How It Works]
- Right: Mock analyzer preview card with score

### Analyzer Demo (interactive mock)
- Textarea: "Paste your article or video description..."
- Button: "Analyze My Content"
- On click: 1.5s scoring animation, then result card
- Result card shows: Score badge, checklist of 4-5 specific fixes, "Fix These" button

### Features Grid (2x3)
1. Instant SEO Score — One click, one number, no mystery
2. Keyword Density Fixer — Knows when you're over/under-using keywords
3. Heading Structure Analyzer — Checks H1/H2/H3 hierarchy at a glance
4. Meta Description Generator — Auto-suggests meta descriptions from your content
5. Internal Link Suggestions — Finds where to add links for SEO juice
6. Readability Score — Flesch-Kincaid grade level for real humans

### How It Works (3 steps with icons)
1. Paste your content into the analyzer
2. Our AI breaks it down in seconds
3. Fix the exact issues and publish with confidence

### Stats Bar
- "50,000+ Creators Analyzed" | "4.9/5 Rating" | "2M+ Content Pieces"

### Testimonials (3 cards)
- Blog founder, YouTuber, Content marketer — realistic names/avatars, short quotes about specific results

### Pricing (3 columns)
- **Starter $0/mo** — 5 analyses/mo, Basic scores
- **Growth $15/mo** — 50 analyses/mo, All features + history
- **Pro $39/mo** — Unlimited + Export PDF reports + Priority

### CTA Section
"Ready to publish content that actually ranks?" + [Get Started Free] button

### Footer
Logo + tagline | Product links | Company links | Social icons | Copyright

## 4. Features & Interactions

### Analyzer Demo (mock)
- State: idle → analyzing → results
- Idle: placeholder text in textarea, disabled button with "Analyze My Content"
- Analyzing: button shows spinner, textarea disabled, animated progress bar
- Results: score counter animates 0→78, checklist items stagger in, score color: green ≥80, yellow 60-79, red <60
- Checklist items: specific, actionable text (e.g. "Add 'SEO tips' to one of your H2 headings")
- "Try Again" clears and resets

### Pricing Cards
- Hover: lift shadow + scale(1.02)
- Growth card: "Most Popular" badge
- CTA buttons: Starter → "Get Started", Growth/Pro → "Start Free Trial"

### Navigation
- Smooth scroll to sections on nav link click
- Nav background becomes solid white + shadow after 50px scroll

## 5. Component Inventory

- `NavBar` — Logo, nav links, CTA button
- `HeroSection` — Headline, subtext, CTAs, analyzer preview
- `AnalyzerDemo` — Textarea, analyze button, animated results card
- `FeaturesGrid` — 6 feature cards
- `HowItWorks` — 3-step horizontal layout with icons
- `StatsBar` — 3 stats in a row
- `Testimonials` — 3 testimonial cards
- `Pricing` — 3 pricing cards
- `CTASection` — Full-width CTA banner
- `Footer` — Links and copyright

## 6. Technical Approach

- **Framework**: Next.js 15 App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with `@import "tailwindcss"` + `@theme {}` block
- **Icons**: Lucide React
- **Font**: Inter via `next/font/google`
- **Animations**: CSS transitions + keyframes (no heavy animation library)
- **State**: React useState for demo analyzer
- **Deploy**: Vercel CLI with token