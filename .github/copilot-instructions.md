# GitHub Copilot Instructions

## Project Context
This is a Next.js 14 web application built with TypeScript, React 18, and Tailwind CSS. The project uses the App Router architecture and follows modern React development patterns.

## Technology Stack
- **Framework**: Next.js 14.x with App Router
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS
- **UI Library**: React 18.x
- **Runtime**: Node.js 18.x+

## Code Style and Conventions

### TypeScript Guidelines
- Always use TypeScript for all `.ts` and `.tsx` files
- Prefer explicit type annotations for function parameters and return types
- Use interface definitions for object types
- Leverage generic types where appropriate
- Enable strict mode in TypeScript configuration

### React Component Patterns
- Use functional components with hooks
- Prefer arrow function syntax for components
- Use proper TypeScript props interfaces
- Implement proper error boundaries
- Follow React 18 concurrent features best practices

### Next.js Specific Patterns
- Use App Router file-based routing (`app/` directory)
- Leverage Server Components by default
- Use Client Components (`'use client'`) only when necessary
- Implement proper metadata API for SEO
- Use Next.js Image component for optimizations

### File and Folder Structure
```
app/                    # App Router pages and layouts
├── (routes)/          # Route groups
├── api/               # API routes
├── globals.css        # Global styles
├── layout.tsx         # Root layout
└── page.tsx           # Pages

components/            # Reusable components
├── ui/               # Base UI components
└── common/           # Common components

lib/                  # Utilities and configurations
types/                # TypeScript type definitions
public/               # Static assets
```

### Import and Export Conventions
- Use absolute imports with path mapping when configured
- Group imports: React/Next.js first, then third-party, then local
- Use named exports for components and utilities
- Use default exports only for pages and layouts

### Styling Guidelines
- Use Tailwind CSS classes for styling
- Follow mobile-first responsive design principles
- Use CSS modules or styled-components for complex styling needs
- Maintain consistent spacing and typography scales

## 🎨 Design System - Untitled Art Gallery Clone

### Design Principles
- **Layout**: Clean, centered, lots of white space. Max width `max-w-6xl` across pages
- **Grid**: Use responsive grids: `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4`
- **Alignment**: Central alignment for nav and content; use `mx-auto` consistently
- **Spacing**: Generous padding and margins: `py-8`, `mb-6`, `gap-6`, `space-x-4`
- **Borders**: Subtle light gray (`border-gray-200`) for dividers
- **Responsiveness**: Layouts stack on mobile, switch to side-by-side from `md:` breakpoint

### Color Palette
- **Background**: `bg-white` (minimalist, gallery-style)
- **Primary Text**: `text-black` (body, titles)
- **Secondary Text**: `text-gray-600` to `text-gray-700` (subtext, product info)
- **Muted Text**: `text-gray-400` to `text-gray-500` (line-through price)
- **Accent**: `text-red-600` (sale labels)
- **Announcement Bar**: `bg-black` + `text-white` (top bar highlight)

### Typography Scale
- **Page Titles**: `text-3xl font-bold` (About, Collections)
- **Section Titles**: `text-xl font-semibold` (About snippet)
- **Body Text**: `text-base text-gray-700` (paragraphs)
- **Product Titles**: `font-medium` (card headings)
- **Price Text**: `text-sm` or `text-base` (sale price bold, regular price strikethrough)
- **Callouts**: `uppercase tracking-wide` (buttons, announcement text)

### Image Guidelines
- **Product Images**: `object-cover w-full aspect-[1/1] rounded-md`
- **Artist Portrait**: `rounded-lg shadow` + `w-full h-auto`
- **Responsive**: Ensure `aspect-ratio` is preserved

### Component Patterns
- **Header**: `border-b border-gray-200 flex justify-between items-center h-16 px-4`
- **Footer**: `border-t border-gray-200 mt-12 py-8 text-sm text-gray-600`
- **Product Grid**: `grid gap-6` inside `max-w-6xl mx-auto px-4 py-8`
- **Buttons**: `text-sm text-gray-600 hover:underline flex items-center`
- **Icons**: Use Heroicons with `h-5 w-5` + `stroke-current`

### Font Configuration
Use sans-serif fonts (Tailwind default or Montserrat):
```css
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap');
```

## Code Generation Preferences

### Component Creation
When creating components:
- Generate TypeScript interfaces for props
- Include proper JSDoc comments for complex functions
- Implement accessibility attributes (ARIA labels, roles)
- Add error handling and loading states
- Use semantic HTML elements

### API Routes
When creating API routes:
- Use proper HTTP status codes
- Implement error handling and validation
- Use TypeScript for request/response types
- Follow RESTful conventions
- Add proper CORS headers when needed

### Database and External APIs
- Use environment variables for sensitive data
- Implement proper error handling and retries
- Use TypeScript types for API responses
- Add loading and error states in UI components

## Performance Considerations
- Lazy load components and images when appropriate
- Use React.memo() for expensive components
- Implement proper caching strategies
- Minimize bundle size with dynamic imports
- Follow Core Web Vitals best practices

## Security Best Practices
- Sanitize user inputs
- Use environment variables for secrets
- Implement proper authentication patterns
- Follow OWASP security guidelines
- Use HTTPS in production

## Testing Patterns
- Write unit tests for utilities and pure functions
- Create component tests for UI interactions
- Mock external dependencies appropriately
- Test error scenarios and edge cases

## Common Patterns to Follow

### Error Handling
```typescript
// Use proper error boundaries and try-catch blocks
try {
  // API call or risky operation
} catch (error) {
  console.error('Error description:', error);
  // Handle gracefully
}
```

### Async Operations
```typescript
// Use proper loading states and error handling
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);
```

### Form Handling
- Use controlled components
- Implement proper validation
- Handle form submission errors
- Provide user feedback

## Avoid These Patterns
- Don't use `any` type unless absolutely necessary
- Avoid inline styles (use Tailwind classes)
- Don't mutate props directly
- Avoid using `useEffect` for derived state
- Don't ignore accessibility requirements

## Environment Configuration
- Use `.env.local` for local development variables
- Prefix public variables with `NEXT_PUBLIC_`
- Use type-safe environment variable validation
- Document all required environment variables

## Deployment Considerations
- Optimize for Vercel deployment (recommended)
- Ensure proper build configuration
- Test SSR/SSG functionality
- Verify API routes work in serverless environment

## Additional Notes
- Follow semantic versioning for dependencies
- Keep dependencies up to date
- Use meaningful commit messages
- Document complex business logic
- Prioritize user experience and performance

When suggesting code, please consider these guidelines and patterns to ensure consistency with the project's architecture and coding standards.
