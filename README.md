# Skyshare Academy Next.js Client

![Skyshare Academy Logo](/public/images/Talent-logo.png)

## 🚀 Overview

**Skyshare Academy** is a comprehensive educational platform dedicated to empowering the next generation of Indonesian youth, mentors, and parents. This modern web application is built with performance, aesthetics, and user experience at its core, providing a seamless interface for accessing various educational programs and resources.

## ✨ Key Features

- **Standardized Layout**: Implements a consistent, device-fluid container system (`1152px` max-width) for a premium desktop experience.
- **Responsive Architecture**: Fully optimized for mobile, tablet, and ultra-wide displays.
- **Dynamic Animations**: Utilizes `framer-motion` for scroll-triggered reveals and micro-interactions.
- **Interactive UI Components**: 
  - Modern sliders and carousels using `Swiper.js`.
  - Responsive navigation and footer systems.
  - Custom-built UI library (`Button`, `Container`, `Reveal`).
- **High-Performance Image Loading**: Leverages `next/image` for optimized webp delivery and responsive sizing.
- **SEO Ready**: Semantic HTML5 structure with optimized meta-tags.

## 🛠 Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Core**: React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Carousel/Sliders**: Swiper.js, React Slick
- **Icons**: React Icons
- **Deployment**: Optimized for Netlify (`netlify.toml` included)

## 🚦 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-repo/skyshareacademy-next-client.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

## 📦 Deployment

This project is configured for seamless deployment on **Netlify**. A `netlify.toml` file is provided in the root directory to handle build commands and the Next.js Runtime plugin.

1. Connect your repository to Netlify.
2. Set the build command to `npm run build`.
3. Set the publish directory to `.next`.
4. Netlify will automatically handle the rest!

## 🧪 Development Standards

To maintain layout consistency, always wrap section content in the reusable `<Container />` component found in `src/components/ui/Container.tsx`. This ensures all sections adhere to the standard `1152px` max-width on desktop.

---

© 2026 Skyshare Academy. Built with ❤️ for Indonesia's Future.
