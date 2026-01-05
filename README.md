# Binaa - Engineering Consultancy Website

<div align="center">

![Binaa Engineering](./doc/screenshot-أفق%20الهندسية%20-%20شركة%20استشارات%20هندسية%20متخصصة%20_%20حلول%20هندسية%20مبتكرة.png)

[![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)

**Modern engineering consultancy website with bilingual support (Arabic/English)**

</div>

---

## Key Features

- **Bilingual Support** - Arabic/English with RTL/LTR auto-switching
- **Performance Optimized** - CSS-only animations, lazy loading, code splitting
- **Modern UI** - Dark theme, glassmorphism, smooth animations
- **Fully Responsive** - Mobile-first design
- **SEO Ready** - Optimized metadata, semantic HTML
- **Accessible** - WCAG compliant, reduced motion support

---

## Tech Stack

```
Next.js 16 (Turbopack)  •  React 19  •  TypeScript  •  Tailwind CSS
Zustand  •  Custom i18n  •  CSS Animations  •  Intersection Observer
```

---

## Project Structure

```
src/
├── app/                    # Next.js App Router
├── components/            
│   ├── layout/            # Navbar, Footer
│   └── features/          # Hero, About, Services, Projects, FAQ, Contact
├── hooks/                 # useInView, useScrollAnimation, useAnimation
├── i18n/                  # Translation system
└── locales/               # ar/en translation files
```

---

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## Architecture

```mermaid
graph LR
    A[User] --> B[App Layout]
    B --> C[Navbar]
    B --> D[Page Sections]
    B --> E[Footer]
    D --> F[Hero]
    D --> G[About]
    D --> H[Services]
    D --> I[Projects]
    D --> J[FAQ]
    D --> K[Contact]
    C --> L[Language Toggle]
    L --> M[Zustand Store]
    M --> N[localStorage]
    F --> O[Scroll Detection]
    G --> O
    H --> O
    I --> O
    J --> O
    K --> O
    O --> P[CSS Animations]
```

---

## Internationalization System

Custom lightweight i18n implementation with:
- Dynamic translation loading
- localStorage persistence  
- Type-safe translation keys
- RTL/LTR auto-detection

**Usage Example:**
```tsx
const { t, language } = useTranslation('home');
<h1>{t('hero.title')}</h1>
```

---

## Animation System

Performance-first CSS animations:
- GPU-accelerated transforms
- Intersection Observer triggers
- Respects `prefers-reduced-motion`
- Zero JavaScript overhead

**Usage Example:**
```tsx
const { ref, shouldAnimate } = useScrollAnimation();
<div ref={ref} className={shouldAnimate ? 'fade-in-up' : 'opacity-0'}>
```

---

## Performance Metrics

- Lighthouse Score: 95+
- Optimized bundle size
- WebP images with lazy loading
- Code splitting per route
- Fast page loads

---

## Documentation

- **[NEXTJS_FEATURES.md](./NEXTJS_FEATURES.md)** - Next.js features guide
- **[I18N_GUIDE.md](./.gemini/...)** - Translation system documentation
- **[walkthrough.md](./.gemini/...)** - Detailed project walkthrough

---

## Customization

```css
/* globals.css - Color scheme */
:root {
  --color-primary: #f59e0b;      /* Amber */
  --color-dark: #0f172a;         /* Slate */
}
```

---

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

---

<div align="center">

**Built for Binaa Engineering Consultancy**

[Live Demo](#) • [Documentation](./NEXTJS_FEATURES.md)

</div>
