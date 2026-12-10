# Reality Loops

Browser-native **Spatial Commerce**, **Real-Time Virtual Try-On (VTO)**, and **AI 3D Asset Generation** platform built with Next.js 16 (App Router, React 19, Turbopack), TypeScript, Tailwind CSS, and `@google/model-viewer`.

For the full multi-service blueprint covering backend endpoints, storage, and GPU inference infrastructure, see [Architecture.md](./Architecture.md).

---

## Homepage Structure (`app/page.tsx`)

- **Editorial Header (`LuxuryHeader`)**: Centered vectorized `REALITY LOOPS` wordmark (`/rl-wordmark.svg`) with horizontal navigation on desktop/tablet (`md+`), and centered interwoven emblem (`/rl-mark.svg`) with mobile drawer on smaller screens.
- **Section 1 — Hero VTO Video Carousel (`VtoVideoHeroCarousel` & `EditorialStatement`)**: Sequential autoplaying showcase (`fashion_vto.mp4`, `eyewear_vto.mp4`, `wrist_vto.mp4`) with top-right play/pause and mute controls plus a desktop-only Reality Loops watermark badge locked via CSS container queries.
- **Section 2 — Offerings Grid (`OfferingsGrid`)**: Four-column photography showcase linking to Virtual Try-On (`/tryon`), Furniture AR (`/furniture`), 3D Dining Menus (`/restaurant`), and AI 3D Forge (`/forge`).
- **Section 3 — Live VTO Production Studio (`VtoProductionShowcase` & `VtoShowcaseCanvas`)**: Alternating 60:40 split showcase pairing full-frame try-on motion (`jewellery-tryon.mp4`) alongside interactive browser `<model-viewer>` previews (`prada_tortoiseshell.glb`).
- **Section 4 — FAQ (`FaqSection`)**: Sticky split layout featuring a direct `connect@realityloops.in` contact block and native find-in-page-searchable `<details>`/`<summary>` FAQ items enhanced cleanly in `app/globals.css`.
- **Global Footer (`LuxuryFooter`)**: Pure-black SaaS footer with inverted vector brand lockup, inline email opt-in form, four-column route directory, smooth `Top` scroll button, and oversized bottom watermark.

---

## Key Application Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Main editorial homepage (`HomePage`) |
| `/tryon` (`/fashion` redirects) | Virtual Try-On suite (fashion, eyewear, wrist, accessories) |
| `/furniture`, `/fur/[id]` | Spatial Furniture AR catalog and room placement viewer |
| `/restaurant`, `/res/[id]` | Dining 3D showcase and interactive digital 3D menus |
| `/forge`, `/forge/library` | AI 3D Forge image-to-3D studio and asset library |
| `/details/[id]` | Standalone WebXR / GLB / USDZ 3D asset inspector |
| `/services/login`, `/services/dashboard/*` | Partner & restaurant management portal |
| `/testing` | Staging sandbox route |

---

## Tech Stack

- **Framework**: Next.js `16.1.1` (App Router, Turbopack), React `19.2.0`, TypeScript `5`
- **3D & WebXR**: `@google/model-viewer` `4.1.0` (GLB / USDZ / Scene Viewer / Quick Look)
- **Styling & UI**: Tailwind CSS `3.4.18`, `lucide-react`, `@heroicons/react`, `react-icons`
- **Motion & Visualizations**: `gsap` / `@gsap/react`, `swiper`, `recharts`
- **AI / API Integration**: `@gradio/client`, graceful API fallback helper (`app/lib/api.ts`)

---

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Configure environment (optional `.env`)**:

   ```env
   PORT=3000
   NEXT_PUBLIC_API=https://api.realityloops.in
   ```

   If `NEXT_PUBLIC_API` is omitted or the local backend is offline, public fetchers in `app/lib/api.ts` fall back automatically to `https://api.realityloops.in`.

3. **Run local development server**:

   ```bash
   npm run dev
   ```

   `scripts/dev.js` reads `PORT` from `.env` (defaulting to `3000`) and starts Next.js bound to `127.0.0.1`.

4. **Typecheck, build, and run production server**:

   ```bash
   npx tsc --noEmit
   npm run build
   npm run start
   ```

5. **Lint**:

   ```bash
   npm run lint
   ```

---

## Contact

- **Email**: [connect@realityloops.in](mailto:connect@realityloops.in)
- **Phone**: +91 76025-48747
