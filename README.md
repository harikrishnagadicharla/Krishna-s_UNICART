# UniCart - Your Ultimate Shopping Destination

A modern, professional e-commerce platform built with Next.js 14, TypeScript, Tailwind CSS, and Zustand.

## Features

- ✨ Modern, spacious, and professional design
- 🛍️ Product browsing with categories
- 🛒 Shopping cart functionality with Zustand
- ❤️ Wishlist management
- 📱 Fully responsive design
- 🎨 Beautiful UI with Tailwind CSS
- ⚡ Fast performance with Next.js 14
- 🔍 Search functionality
- 💳 Professional homepage layout

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Icons**: Lucide React
- **Images**: Next.js Image Optimization

## Project Structure

```
unicart/
├── app/                    # Next.js 14 app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # Reusable UI components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── CategoryGrid.tsx
│   ├── ProductCard.tsx
│   ├── FeaturedProducts.tsx
│   ├── Benefits.tsx
│   ├── Newsletter.tsx
│   └── Footer.tsx
├── store/                 # Zustand stores
│   ├── cartStore.ts
│   └── wishlistStore.ts
├── lib/                   # Utility functions
│   └── utils.ts
├── data/                  # Mock data
│   ├── products.json
│   └── categories.json
└── public/                # Static assets
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Design Features

### Professional Spacing
- Generous padding between all sections (py-16, py-20)
- Proper margins around containers (mx-auto, px-8)
- Adequate spacing between elements (gap-8, gap-12)
- Breathing room around text and images
- NO cramped or crowded layouts

### Layout Components

#### Header
- Sticky navigation
- Search bar
- User actions (Account, Wishlist, Cart)
- Cart and wishlist item counters
- Blue promotional banner

#### Hero Section
- Gradient background
- Clear call-to-action buttons
- Professional typography
- Generous padding

#### Categories
- 6 main categories
- Icon-based design
- Hover effects
- Proper spacing between cards

#### Featured Products
- Product cards with images
- Add to cart functionality
- Wishlist toggle
- Rating and reviews
- Professional spacing

#### Benefits Section
- Free Shipping
- Easy Returns
- Secure Payment

#### Newsletter
- Email subscription
- Beautiful gradient background

#### Footer
- Company information
- Quick links
- Customer service links
- Social media icons
- Legal links

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Configuration

### Absolute Imports
The project uses absolute imports configured in `tsconfig.json`:
- `@/components/*`
- `@/store/*`
- `@/lib/*`
- `@/data/*`

### Tailwind CSS
Custom configuration in `tailwind.config.js` with extended colors and utilities.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Created by Aishani

---

**UniCart by Aishani** - Your Ultimate Shopping Destination 🛍️

