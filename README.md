# OMEGA Watches Website Clone

A high-performance, animated clone of the OMEGA watches website built with Next.js, React Three Fiber, and Framer Motion.

## Features

- 🎨 **Modern UI/UX** - Beautiful, responsive design matching the original OMEGA website
- 🎬 **Smooth Animations** - Powered by Framer Motion for fluid transitions
- 🎯 **3D Graphics** - Interactive 3D watch models using React Three Fiber
- ⚡ **Performance Optimized** - Built with Next.js 16 for optimal performance
- 📱 **Fully Responsive** - Works seamlessly on all devices
- 🎭 **Advanced Animations** - Scroll-triggered animations, parallax effects, and more

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Three Fiber** - React renderer for Three.js
- **Framer Motion** - Production-ready motion library
- **GSAP** - Advanced animation library
- **React Intersection Observer** - Scroll-based animations

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd clothing-new
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Footer component
│   ├── HeroSection.tsx     # Hero section with 3D watch
│   ├── ProductShowcase.tsx # Product grid
│   ├── FeatureSection.tsx  # Features grid
│   ├── VideoHero.tsx       # Video hero section
│   ├── CollectionBanner.tsx # Collection banners
│   ├── AnimatedText.tsx    # Animated text component
│   └── ParallaxSection.tsx # Parallax effects
└── public/                 # Static assets
```

## Key Components

### HeroSection
Features an interactive 3D watch model that rotates automatically, created with React Three Fiber.

### ProductShowcase
Displays products in a responsive grid with hover animations and scroll-triggered reveals.

### Header
Sticky navigation with dropdown menus and smooth scroll effects.

### Animations
- Scroll-triggered animations using Intersection Observer
- Parallax scrolling effects
- Hover interactions
- Page transitions

## Performance Optimizations

- **Code Splitting** - Automatic code splitting with Next.js
- **Image Optimization** - Next.js Image component for optimized images
- **Lazy Loading** - Components load on demand
- **SWC Minification** - Fast compilation and minification
- **Package Optimization** - Optimized imports for Three.js and Framer Motion

## Build for Production

```bash
npm run build
npm start
```

## Customization

### Colors
Edit `app/globals.css` to customize the color scheme:
- `--omega-gold`: Primary gold color (#d4af37)
- `--omega-dark`: Dark theme color (#1a1a1a)

### Animations
Adjust animation timings and effects in individual components using Framer Motion props.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is a clone for educational purposes.

## Acknowledgments

- Original design by OMEGA Watches
- Built with modern web technologies for best performance
