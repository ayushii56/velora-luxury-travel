# VELORA

### The World, Beyond Ordinary.

[![Next.js](https://img.shields.io/badge/Next.js-16.5-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss)](https://tailwindcss.com/)

VELORA is a cinematic travel-discovery experience for curious travellers. Explore extraordinary destinations, considered places to stay, experiences worth travelling for, and editorial stories — all brought together in a calm, image-led interface.

> **A design-led demo, not a booking platform.** Stay prices and ratings are illustrative, and the newsletter form is not connected to a mailing list or email service.

**Repository:** [github.com/ayushii56/velora-luxury-travel](https://github.com/ayushii56/velora-luxury-travel)

---

## Contents

- [Explore](#explore)
- [Highlights](#highlights)
- [Getting started](#getting-started)
- [Built with](#built-with)
- [Project structure](#project-structure)
- [Demo content and integrations](#demo-content-and-integrations)
- [Deploy](#deploy)
- [License](#license)

## Explore

| Page | What you’ll find |
| --- | --- |
| `/` | A cinematic introduction, featured escapes, stays, experiences, journal stories, and newsletter form |
| `/destinations` | Searchable destinations with region filters |
| `/destinations/[slug]` | Destination story, seasonal notes, gallery, suggested stays, and nearby places |
| `/stays` | Searchable accommodation collection with stay-style filters and price sorting |
| `/experiences` | Experiences grouped by travel mood |
| `/journal` | Editorial cover and story collection |
| `/journal/[slug]` | Full-length sample travel story |
| `/about` | VELORA’s point of view and brand story |

## Highlights

- Editorial art direction with a forest-green, warm-ivory, and champagne palette
- Full-screen video hero with a photographic fallback
- Responsive layouts designed for desktop, tablet, and mobile
- Search, filters, sorting, empty states, and a horizontally scrolling stay collection
- Animated navigation, loading treatment, scroll reveals, and destination card interactions
- Newsletter input validation with clear demo-only success feedback
- Reduced-motion support and accessible form labels
- Curated destination photography from Unsplash and a hero video from Pexels

## Design direction

VELORA is designed as an editorial travel journal rather than a booking dashboard. Large serif typography, generous whitespace, asymmetrical photography, and restrained motion give each destination room to breathe.

| Token | Colour | Use |
| --- | --- | --- |
| Forest | `#14251E` | Navigation, dark sections, and footer |
| Warm ivory | `#F5F0E7` | Editorial backgrounds |
| Champagne | `#C6A879` | Small accents and details |
| Muted sage | `#A6B3A0` | Secondary accents |
| Charcoal | `#191B19` | Main text |

## Getting started

### Requirements

- Node.js 20.9 or newer
- npm

### Install and run locally

```bash
git clone https://github.com/ayushii56/velora-luxury-travel.git
cd velora-luxury-travel
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run lint
npm run build
npm run start
```

The production server runs at [http://localhost:3000](http://localhost:3000).

## Built with

- [Next.js](https://nextjs.org/) App Router
- [React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Framer Motion](https://motion.dev/) for transitions and navigation
- [Lucide](https://lucide.dev/) icons

## Project structure

```text
src/
├── app/
│   ├── about/
│   │   └── page.tsx            # Brand story
│   ├── destinations/
│   │   ├── [slug]/
│   │   │   └── page.tsx        # Individual destination pages
│   │   └── page.tsx            # Searchable destination collection
│   ├── experiences/
│   │   └── page.tsx            # Filterable experience collection
│   ├── journal/
│   │   ├── [slug]/
│   │   │   └── page.tsx        # Individual editorial stories
│   │   └── page.tsx            # Journal index
│   ├── stays/
│   │   └── page.tsx            # Search, filter, and sort stays
│   ├── globals.css             # Design system and responsive styles
│   ├── layout.tsx              # Metadata and shared site shell
│   └── page.tsx                # Homepage
├── components/
│   ├── cards.tsx               # Reusable editorial and destination cards
│   ├── interactive.tsx         # Client-side search, filters, and forms
│   └── site-shell.tsx          # Navigation, loading screen, and footer
└── lib/
    └── content.ts              # Curated destinations, stays, experiences, and stories
```

## Demo content and integrations

- **Stays:** Sample properties, nightly rates, and ratings are for illustration only. There is no booking inventory, availability check, or payment flow.
- **Newsletter:** The form validates the address in the browser. It does not store the email or send a subscription.
- **Photography and video:** Remote Unsplash and Pexels assets require an internet connection. The homepage video includes a still-image fallback.
- **Search and filters:** Operate on the included in-memory sample content; there is no backend or external search service.

## Deploy

VELORA can be deployed as a standard Next.js app. For a quick deployment, import the repository into [Vercel](https://vercel.com/new) and use the default Next.js build settings.

## License

No license has been added to this repository yet. All rights remain with their respective owners.

## Author

A Pandey

