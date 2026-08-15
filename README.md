# Rayfield Systems - Premium Glassy Website

A modern, high-performance website for Rayfield Systems featuring a premium glassmorphic design aesthetic built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Premium Glassmorphic Design**: Beautiful glass effects with backdrop blur and subtle shadows
- **Fully Responsive**: Optimized for all device sizes with fluid typography
- **Smooth Animations**: Powered by Framer Motion for buttery-smooth interactions
- **Performance Optimized**: Built with Next.js 14 for optimal loading and rendering
- **Accessibility First**: WCAG AA compliant with semantic HTML and ARIA labels
- **Type Safe**: Full TypeScript support for safer development

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom glass utilities
- **Animations**: Framer Motion
- **Fonts**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
rayfield/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and glass utilities
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── GlassCard.tsx
│   │   ├── Container.tsx
│   │   └── Section.tsx
│   ├── Navbar.tsx        # Glassmorphic navigation
│   ├── Hero.tsx          # Hero section
│   ├── Features.tsx      # Features grid
│   ├── DocumentProcessing.tsx
│   ├── Testimonials.tsx
│   ├── FooterCTA.tsx
│   └── Footer.tsx
├── public/               # Static assets
├── tailwind.config.ts    # Tailwind configuration
└── tsconfig.json         # TypeScript configuration
```

## Design System

### Colors

- **Background**: Pure white (#FFFFFF)
- **Foreground**: Deep black (#0A0A0A)
- **Accent**: Charcoal (#1A1A1A)

### Glass Effects

The project includes custom glass utilities:

- `.glass` - Standard glass effect
- `.glass-strong` - Stronger blur and opacity
- `.glass-subtle` - Lighter effect
- `.glass-navbar` - Optimized for navigation

### Typography

- **Primary**: Inter (variable font)
- **Fluid sizing**: Uses CSS `clamp()` for responsive typography
- Sizes: fluid-sm through fluid-4xl

## Components

### Reusable UI Components

- **Button**: Primary, secondary, and glass variants
- **GlassCard**: Animated cards with hover effects
- **Container**: Responsive content wrapper
- **Section**: Standardized section spacing

### Page Sections

1. **Navbar**: Fixed glassmorphic navigation with scroll effects
2. **Hero**: Full-height hero with parallax and stats
3. **Features**: Three-column grid showcasing capabilities
4. **Document Processing**: Two-column layout with visualization
5. **Testimonials**: Customer reviews with ratings
6. **Footer CTA**: Contact and demo booking
7. **Footer**: Site links and social media

## Customization

### Modifying Colors

Edit `tailwind.config.ts`:

```typescript
extend: {
  colors: {
    background: "#FFFFFF",
    foreground: "#0A0A0A",
    accent: "#1A1A1A",
  },
}
```

### Adjusting Glass Effects

Modify glass utilities in `app/globals.css`:

```css
.glass {
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(16px) saturate(180%);
  border: 1px solid rgba(0, 0, 0, 0.08);
}
```

## Performance

- Optimized backdrop-filter usage
- Will-change properties for animated elements
- Lazy loading with Intersection Observer
- Minimal layout shifts

## Accessibility

- Semantic HTML5 structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus visible states
- Sufficient color contrast (WCAG AA)

## Browser Support

- Chrome/Edge 88+
- Firefox 103+
- Safari 15.4+

Note: Backdrop-filter requires modern browsers

## License

All rights reserved - Rayfield Systems

## Contact

For questions or support, contact: contact@rayfieldsystems.com
