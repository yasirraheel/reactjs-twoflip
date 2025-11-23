# 🎯 Quick Reference Guide

## 📁 Project Structure

```
react_twoflip/
├── .github/
│   └── copilot-instructions.md    # Project setup tracking
├── src/
│   ├── app/                       # Next.js 14 App Router
│   │   ├── layout.tsx            # Root layout with SEO
│   │   ├── page.tsx              # Homepage
│   │   └── globals.css           # Global styles
│   ├── components/               # React Components
│   │   ├── Header.tsx            # Navigation + Search
│   │   ├── Footer.tsx            # Footer with links
│   │   ├── HeroSection.tsx       # Hero banner
│   │   ├── FlashDeals.tsx        # Flash sales section
│   │   ├── CategoryGrid.tsx      # Category navigation
│   │   ├── FeaturedProducts.tsx  # Featured products
│   │   ├── ProductCard.tsx       # Product card component
│   │   └── PromoBanner.tsx       # Promo banner
│   ├── services/
│   │   └── api.service.ts        # Laravel API functions
│   ├── lib/
│   │   └── api.ts                # Axios configuration
│   └── types/
│       └── index.ts              # TypeScript types
├── public/                        # Static files
├── .env.example                   # Environment template
├── README.md                      # Full documentation
├── SETUP.md                       # Setup instructions
└── package.json                   # Dependencies
```

## 🚀 Essential Commands

```powershell
# Install dependencies (after terminal restart)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🔧 Environment Variables

Create `.env.local` from `.env.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## 🎨 Key Components

### Header Component
- Logo and branding
- Search bar with live search
- User account icon
- Shopping cart with badge
- Category navigation menu

### Homepage Sections
1. **HeroSection** - Main banner with CTAs
2. **FlashDeals** - Time-limited deals with countdown
3. **CategoryGrid** - 8 product categories
4. **PromoBanner** - Special promotions
5. **FeaturedProducts** - Curated products

### ProductCard
- Product image placeholder
- Discount badge
- Star rating
- Price (current + original)
- Sold count
- Add to cart button (on hover)

## 🔌 API Integration

All Laravel API calls are in `src/services/api.service.ts`:

```typescript
import { productService, cartService } from '@/services/api.service'

// Get products
const products = await productService.getAll()

// Add to cart
await cartService.addItem(productId, quantity)
```

### Available Services
- `productService` - Products CRUD
- `categoryService` - Categories
- `cartService` - Shopping cart
- `orderService` - Orders
- `authService` - Authentication

## 🎨 Styling with Tailwind

Custom colors defined in `tailwind.config.js`:

```js
primary-500  // Orange (#f97316)
primary-600  // Dark Orange (#ea580c)
secondary-500  // Red (#ef4444)
secondary-600  // Dark Red (#dc2626)
```

Custom animations:
- `animate-fade-in`
- `animate-slide-up`
- `animate-pulse-slow`

## 📱 Responsive Design

Breakpoints:
- `sm:` - 640px
- `md:` - 768px
- `lg:` - 1024px
- `xl:` - 1280px

## 🔍 SEO Configuration

Edit metadata in `src/app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Your Store Name',
  description: 'Your description',
  keywords: 'your, keywords',
}
```

## 🛠️ Customization Tips

### Change Colors
Edit `tailwind.config.js` → `theme.extend.colors`

### Add New Component
1. Create file in `src/components/YourComponent.tsx`
2. Import in page: `import YourComponent from '@/components/YourComponent'`
3. Use: `<YourComponent />`

### Add New Page
1. Create folder in `src/app/your-page/`
2. Add `page.tsx` file
3. Access at `/your-page`

### Connect to Laravel API
1. Set `NEXT_PUBLIC_API_URL` in `.env.local`
2. Use services from `api.service.ts`
3. Ensure Laravel CORS is configured

## 🐛 Common Issues

### "Module not found" errors
- Run `npm install`
- Restart VS Code

### API connection fails
- Check Laravel backend is running
- Verify `.env.local` has correct API URL
- Check Laravel CORS configuration

### Port 3000 already in use
- Kill process: `npx kill-port 3000`
- Or use different port: `npm run dev -- -p 3001`

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs)
- [Axios Docs](https://axios-http.com/docs)

## 🎯 Next Steps

1. ✅ Restart terminal for Node.js
2. ✅ Run `npm install`
3. ✅ Configure `.env.local`
4. ✅ Start dev server: `npm run dev`
5. 🔄 Connect your Laravel backend
6. 🎨 Customize design to your brand
7. 📊 Add real product data
8. 🚀 Deploy to production

---

**Built with Next.js 14 + TypeScript + Tailwind CSS**
