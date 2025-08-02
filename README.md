# Untitled Art Gallery

A modern Next.js 14 web application for an art gallery, built with TypeScript, React 18, and Tailwind CSS. Features a clean, minimalist design inspired by contemporary art galleries.

## Features

- **Modern Tech Stack**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Responsive Design**: Mobile-first approach with clean, gallery-style layouts
- **Product Showcase**: Interactive product grid with hover effects and sale badges
- **SEO Optimized**: Proper metadata and semantic HTML structure
- **Performance**: Optimized images with Next.js Image component
- **Accessibility**: ARIA labels and semantic HTML elements

## Design System

### Layout Principles
- Clean, centered layouts with generous white space
- Maximum width of `max-w-6xl` across all pages
- Responsive grid systems that stack on mobile
- Consistent spacing using Tailwind's scale

### Typography
- Montserrat font family for modern aesthetics
- Clear hierarchy with defined text scales
- Proper contrast ratios for accessibility

### Color Palette
- Primary: White background with black text
- Secondary: Various shades of gray for subtle elements
- Accent: Red for sale badges and highlights

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd untitled-art-gallery
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # App Router pages and layouts
│   ├── about/             # About page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── common/           # Common components (Header, Footer)
│   └── ui/               # UI components (ProductCard, ProductGrid)
├── lib/                  # Utilities and data
├── types/                # TypeScript type definitions
└── public/               # Static assets
```

## Key Components

### Header
- Responsive navigation with mobile menu
- Shopping cart icon with item count
- Search functionality
- Sticky positioning

### ProductGrid
- Responsive grid layout
- Product cards with hover effects
- Sale badges for discounted items
- Optimized images

### Footer
- Multi-column layout
- Newsletter subscription
- Quick links and customer service info

## Development

### Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

### Styling
This project uses Tailwind CSS with custom components defined in `globals.css`. Follow the established design patterns for consistency.

### Adding New Products
Update the `sampleProducts` array in `lib/data.ts` to add new products to the gallery.

## Deployment

The project is optimized for deployment on Vercel:

1. Push your code to a Git repository
2. Connect your repository to Vercel
3. Deploy with zero configuration

## Contributing

1. Follow the established code style and conventions
2. Use TypeScript for all new components
3. Maintain responsive design principles
4. Test across different screen sizes
5. Ensure accessibility standards are met

## License

This project is licensed under the MIT License.
