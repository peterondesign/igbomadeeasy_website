# Techbeta X Landing Page

A modern, responsive landing page for Techbeta X - "The notes app for power users".

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Package Manager**: npm

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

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
src/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Main landing page
│   └── globals.css     # Global styles
├── components/         # Reusable components (to be added)
public/                 # Static assets
```

## Features Implemented

- ✅ Navigation bar with menu links
- ✅ Hero section with headline and CTA buttons
- ✅ Phone mockup showcase
- ✅ User testimonials
- ✅ Features section (Real-time sync, Easy organization)
- ✅ Icons grid display
- ✅ Encryption feature highlight
- ✅ Responsive design
- ✅ Tailwind CSS styling

## Customization

To customize the website:

1. **Colors**: Edit theme colors in `tailwind.config.js`
2. **Content**: Update text and links in `src/app/page.tsx`
3. **Images**: Add image assets to the `public/` folder and replace emoji placeholders

## Future Enhancements

- Add real images and screenshots
- Create separate pages (About, Pricing, Blog)
- Add navigation logic
- Implement form submissions
- Add animations and interactions
- SEO optimization

## Deployment

Deploy to Vercel (recommended for Next.js):

```bash
npm install -g vercel
vercel
```

Or deploy to any Node.js hosting platform.
