# CyberSecure Landing Page

A modern, production-ready marketing home page for the **CyberSecure** cybersecurity platform, built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser to view the CyberSecure home page.

## Tech Stack

- **Framework**: Next.js (App Router, React 18, TypeScript)
- **Styling**: Tailwind CSS (with a custom burgundy theme)
- **Layout**:
  - Sticky top navigation bar with responsive hamburger menu
  - Hero section with two-column layout and CTA buttons
  - Auto-playing, touch-friendly carousel
  - Feature grid, courses/about content, and CTA section
  - Accessible footer with company, links, and contact information

## Structure

- `app/layout.tsx` – Global layout, metadata, and base HTML structure
- `app/page.tsx` – Home page composition using reusable components
- `components/Navbar.tsx` – Fixed top navigation bar
- `components/Hero.tsx` – Main hero section
- `components/Carousel.tsx` – 3-slide auto-playing slider
- `components/Features.tsx` – Feature card grid section
- `components/CoursesAboutSection.tsx` – Courses and about sections
- `components/CTASection.tsx` – Call-to-action section
- `components/Footer.tsx` – Footer with company info and links
- `tailwind.config.ts` – Tailwind configuration with custom colors and shadows
- `app/globals.css` – Global styles and Tailwind directives

This layout is intentionally designed to be easy to extend with authentication, real data, and additional pages in later steps.

