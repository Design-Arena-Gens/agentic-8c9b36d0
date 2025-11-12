# Luxe Voyage Studio

Create ready-to-post luxury travel storytelling across Instagram, TikTok, Pinterest, and LinkedIn. The studio pairs editorial copy, content prompts, and rollout strategy for high-end itineraries.

## Stack

- [Next.js 14](https://nextjs.org/) with the App Router
- TypeScript + strict ESLint config
- Handcrafted styling via CSS custom properties

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to explore the agent console.

## Deploy

The project is optimized for Vercel. Build with `npm run build` and deploy using `vercel deploy --prod`.

## Project Structure

```
app/
  layout.tsx        Root layout & metadata
  page.tsx          Entry point rendering the TravelAgent experience
components/
  TravelAgent.tsx   Client-side agent console and UI logic
data/
  destinations.ts   High-touch destination datasets
lib/
  generator.ts      Content plan generator utilities
```

## Features

- Luxury itinerary dataset with mood boards, signature moments, and audience positioning
- Multi-platform content generator with tone controls and creative prompts
- Instant itinerary scaffold, rollout intelligence, and production notes
- Rich visual styling inspired by editorial travel magazines

## License

Released under the MIT License.
