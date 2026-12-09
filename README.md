# Chamomile Media — Creative Agency Digital Experience

<div align="center">
  <img src="public/logo.png" alt="Chamomile Media Official Logo" width="120" />
  <h3>Calming the Chaos of Branding.</h3>
  <p>A bespoke, animated 3D web experience designed and developed for <strong>Chamomile Media</strong>, a premier United States-focused creative marketing and branding agency.</p>

  <p>
    <a href="https://www.instagram.com/chamomile.media/">
      <img src="https://img.shields.io/badge/Instagram-@chamomile.media-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram" />
    </a>
    <img src="https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/Three.js-r160-049EF4?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js" />
    <img src="https://img.shields.io/badge/TypeScript-5.4-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  </p>
</div>

---

## 🌟 Key Interactive 3D Experiences

### 1. Interactive 3D Chamomile Studio (`ChamomileHeroCanvas.tsx`)
- **Fibonacci Spiral Capitulum:** Rendered using 280 procedural florets mapped to the golden angle ($\theta = n \times 137.508^\circ$) with an internal glowing amber light.
- **Double-Layered Ray Petals:** 36 curved, sculpted chamomile/sunflower petals with realistic scalloped tips and longitudinal cup curvature.
- **360° Free Drag Orbit:** Click and drag in any direction to freely spin the 3D flower with smooth physics inertia.
- **Real-time Lighting Moods:** Toggle instantly between **Golden Hour (☀️)**, **Botanical Studio (🌿)**, and **Midnight Bloom (🌙)** bioluminescent night mode.
- **Pollen Burst Shockwave:** Click anywhere on the 3D flower to launch a radial wave of sparkling golden particles.
- **3D Aerodynamic Falling Petals:** Miniature falling petals that flutter, tumble, and roll through the air with aerodynamic drag.

### 2. 3D "Chaos → Clarity" Metaphor (`ChaosToClarityCanvas.tsx`)
- Directly embodies the agency's tagline: *"Calming the Chaos of Branding"*.
- Features an interactive transformation slider allowing users to scrub between **0% Chaos** (turbulent, fragmented brand petals and debris floating in disorder) and **100% Clarity** (magnetic reassembly into the harmonious Chamomile emblem).

### 3. Interactive 3D Tilt Cards (`ServiceCard3D.tsx`)
- Custom perspective calculation (`perspective(1000px) rotateX(...) rotateY(...)`) with dynamic glare reflection that tracks mouse position across all 6 service cards.

---

## 🎨 Brand Color Palette

| Token | Hex Code | Visual Application |
|---|---|---|
| **Botanical Blue** | `#398EAC` | Interactive elements, primary buttons, sculpted 3D leaves |
| **Warm Golden Yellow** | `#FDB735` | Sun disc core, radiant glows, CTAs, highlight accents |
| **Soft Chamomile Beige** | `#E8D2B3` | Organic petals, soft borders, warm background tints |
| **Pure White** | `#FFFFFF` | Emblem badge, crisp card backgrounds |
| **Warm Ivory / Cream** | `#FAF7F2` | Page background, calming botanical atmosphere |
| **Deep Charcoal** | `#20282C` | Editorial typography, footer, dark-mode accents |
| **Muted Sage** | `#A9B9A2` | Calyx geometry, badges, secondary accents |

---

## 🏛️ Website Architecture (13 Sections)

1. **Navigation:** Floating glassmorphic navbar with active section tracking, mobile drawer, and *"Let's Talk →"* action.
2. **Hero:** *"Your Brand Deserves to Bloom"* with embedded 3D Chamomile Studio.
3. **Brand Introduction:** *"Less Chaos. More Clarity. Better Growth."* with the 3D Chaos-to-Clarity transformer.
4. **Services:** 6 modular disciplines with 3D tilt cards and detailed modal inspect drawers:
   - Brand Strategy & Identity
   - Social Media Marketing
   - Creative Content Creation
   - Website Design & Development
   - Performance Marketing
   - Digital Growth Strategy
5. **Why Choose Us?:** 4-pillar differentiator system (Strategy, Creativity, Partnership, Growth).
6. **Creative Process:** 5-step interactive methodology timeline (Discover, Strategize, Create, Launch, Optimize & Grow).
7. **Selected Work:** Editorial portfolio grid with category filter tabs and interactive case study modal.
8. **Brand Philosophy:** *"Good Marketing Should Feel Like Growth, Not Noise"* with warm beige typography.
9. **Testimonials:** Verified sample client review carousel with growth metrics.
10. **FAQ:** 7-question animated accordion covering scope, onboarding, and timelines.
11. **Final Conversion CTA:** *"Ready to Make Your Brand Bloom?"* with celebratory particle burst.
12. **Contact Section:** Production-ready form with strict validation connected to `/api/contact`.
13. **Footer:** Deep charcoal aesthetic, sitemap, legal copyright, and official tagline.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router, Server Components & Route Handlers)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **3D Graphics:** [Three.js](https://threejs.org/) (WebGL, PCF Soft Shadows, ACES Filmic Tone Mapping)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animation & Effects:** [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+ or v20+ / v22+
- npm, yarn, or pnpm

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/dhruvi124/chomomile_media.git
   cd chomomile_media
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000).

---

## 📦 Production Build

To generate the optimized production build:

```bash
npm run build
npm run start
```

---

## 📬 Contact & Inquiries

- **Official Instagram:** [@chamomile.media](https://www.instagram.com/chamomile.media/)
- **Business Email:** hello@chamomilemedia.com
- **Positioning:** United States Market Coverage (Nationwide)

---

## 📄 License

Created for **Chamomile Media**. All rights reserved.
