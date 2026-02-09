
# Roam360 Landing Page (PoC)

This is a Proof of Concept (POC) for a version version of the current Roam360 landing page using Next.js instead of Wix.

The goal was to re-create a like-for-like version of the existing site using the Roam360 frontend stack, with an architecture that can grow with the product. 

_Note: Speed was a factor in some decisions as this was a weekend project, but the results are a reasonably solid, responsive, and maintainable landing page that can be iterated on and expanded as needed._


## The Stack 

*   **Framework:** Next.js 16 (App Router)
*   **Styling:** Tailwind CSS v4
*   **UI Library:** HeroUI v3 (Beta)
*   **Typography:** Poppins (Taken from existing site)

## Architecture

Note: The below decisions were made based on the existing pattern and structure of the site, these can be iterated on as content and design evolves.

### 1. The "Data-as-CMS" Pattern
Instead of hardcoding each page's text in separate files, the content is decoupled from the code.

*   **The Brain:** `lib/data.ts` acts as a lightweight, internal CMS.
*   **The Benefit:** To add a new Industry Vertical (e.g., "Mining"), you can add a data entry to this file instead of creating a new page, and the application generates the route, SEO metadata, and layout automatically.

### 2. Composable "Zig-Zag" Sections
Rather than building unique layouts for every single feature page (GPS, Video, Waste), I implemented a reusable **Zig-Zag Component**.

*   This component accepts an `orientation` prop (`left` or `right`) to create visual rhythm.
*   It ensures that no matter how much content we add, the spacing, typography, and mobile responsiveness remain perfect and on-brand.

### 3. Dynamic Routing
The site uses Next.js Dynamic Routes (`/app/features/[slug]/page.tsx`).
*   Visiting `/features/gps-tracking` or `/features/video-playback` renders the same template, populated with different data and sections based on the shape of the data in `lib/data.ts`.
*   This allows us to maintain 1 template file instead of 12+ individual pages.

## Design System & Theming

*   **Semantic Colors:** The theme colours are taken from the existing site and configured using native CSS variables (`--color-rvs-green`), which are then referenced in Tailwind's config.
*   **Typography:** Using the Poppins variable font as found in the existing landing site.

## Getting Started

First, install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Next Steps

1.  **Finish implementing the CMS data and structure**: Bring remaining content in, consider flexibility of current implementation and adjust as needed. 
2.  **Headless CMS:** Eventually, `lib/data.ts` could be replaced by a fetch call to a CMS (Sanity/Contentful) to allow non-devs to edit content.
3.  **SEO & Performance:** Add metadata, optimise images, and ensure Lighthouse scores are suitable for production.