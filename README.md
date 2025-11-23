# TwoFlip - High-Performance E-commerce Frontend

A blazing-fast Next.js 14 e-commerce storefront with Temu-inspired design, built for optimal performance and SEO.

## 🚀 Features

- ⚡ **Next.js 14** with App Router for server-side rendering
- 🎨 **Temu-Inspired Design** - Modern, fast, and user-friendly interface
- 📱 **Fully Responsive** - Optimized for all devices
- 🔍 **SEO Optimized** - Server-side rendering for perfect SEO
- 🚀 **Blazing Fast** - Optimized images, code splitting, and performance
- 🛒 **Shopping Features** - Cart, wishlist, search, and filtering
- 🔐 **Laravel Integration** - Ready to connect with Laravel backend APIs
- 💳 **Payment Ready** - Structured for payment gateway integration
- 📊 **Product Management** - Categories, filters, flash deals
- 🎯 **TypeScript** - Type-safe development

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API Client**: Axios
- **Backend**: Laravel (API integration ready)
- **Deployment**: Vercel-ready

## 📋 Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun
- Laravel backend API (optional, can use mock data)

## 🏗️ Installation

### 1. **Install Node.js** (if not already installed)

The project requires Node.js. You can download it from [nodejs.org](https://nodejs.org/).

After installation, restart your terminal or VS Code, then verify:

```powershell
node --version
npm --version
```

### 2. **Install Dependencies**

```powershell
npm install
```

### 3. **Environment Setup**

Copy the example environment file and configure your Laravel API URL:

```powershell
Copy-Item .env.example .env.local
```

Edit `.env.local` and set your Laravel backend URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 4. **Run Development Server**

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 Project Structure

```
twoflip-ecommerce/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout with SEO metadata
│   │   ├── page.tsx           # Homepage
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   │   ├── Header.tsx         # Navigation header
│   │   ├── Footer.tsx         # Footer with links
│   │   ├── HeroSection.tsx    # Hero banner
│   │   ├── FlashDeals.tsx     # Flash deals section
│   │   ├── CategoryGrid.tsx   # Category navigation
│   │   ├── FeaturedProducts.tsx
│   │   ├── ProductCard.tsx    # Product display card
│   │   └── PromoBanner.tsx    # Promotional banner
│   ├── services/              # API services
│   │   └── api.service.ts     # Laravel API integration
│   └── lib/                   # Utilities
│       └── api.ts             # Axios configuration
├── public/                    # Static assets
├── .env.example              # Environment variables template
├── next.config.js            # Next.js configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies

```

## 🔌 Laravel Backend Integration

### API Endpoints Expected

The frontend expects these Laravel API endpoints:

```
GET    /api/products              # Get all products
GET    /api/products/:id          # Get product details
GET    /api/products/featured     # Get featured products
GET    /api/products/flash-deals  # Get flash deals
GET    /api/categories            # Get all categories
GET    /api/cart                  # Get user cart
POST   /api/cart/items            # Add to cart
PUT    /api/cart/items/:id        # Update cart item
DELETE /api/cart/items/:id        # Remove from cart
POST   /api/orders                # Create order
GET    /api/orders                # Get user orders
POST   /api/auth/login            # User login
POST   /api/auth/register         # User registration
```

### Example Laravel CORS Setup

In your Laravel backend, install and configure CORS:

```bash
php artisan install:api
```

Configure `config/cors.php`:

```php
'paths' => ['api/*'],
'allowed_origins' => ['http://localhost:3000'],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
```

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:

```js
colors: {
  primary: {
    500: '#f97316',  // Orange
    600: '#ea580c',
  },
  secondary: {
    500: '#ef4444',  // Red
    600: '#dc2626',
  },
}
```

### Components

All components are in `src/components/` and can be easily customized.

### API Integration

Update `src/lib/api.ts` to modify API base URL and authentication logic.

## 📦 Build for Production

```powershell
npm run build
npm start
```

## 🚀 Deployment

### Vercel (Recommended)

```powershell
npm install -g vercel
vercel
```

### Other Platforms

Build the project and deploy the `.next` folder with Node.js support.

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Laravel backend API URL | `http://localhost:8000/api` |

## 📱 Features Breakdown

### Homepage Components

1. **Hero Section** - Eye-catching banner with CTAs
2. **Flash Deals** - Time-limited offers with countdown
3. **Category Grid** - 8 main product categories
4. **Promo Banner** - Promotional offers
5. **Featured Products** - Curated product selection

### Performance Optimizations

- Server-side rendering (SSR)
- Automatic code splitting
- Image optimization with Next.js Image
- Lazy loading components
- Optimized bundle size

### SEO Features

- Metadata in all pages
- Open Graph tags
- Structured data ready
- Semantic HTML
- Fast Core Web Vitals

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you need help:
1. Check the [Next.js Documentation](https://nextjs.org/docs)
2. Check the [Tailwind CSS Documentation](https://tailwindcss.com/docs)
3. Open an issue in the repository

## 🎯 Why Next.js Over React?

**Next.js was chosen for your e-commerce site because:**

1. **SEO-First** - Server-side rendering makes your products instantly crawlable by Google
2. **Performance** - Faster initial page loads = higher conversion rates
3. **Built-in Optimization** - Image optimization, font optimization, automatic code splitting
4. **User Experience** - Better Core Web Vitals scores
5. **API Routes** - Can act as middleware between your Laravel backend and frontend

This makes it significantly faster and more SEO-friendly than a plain React app, which is critical for e-commerce success.

---

**Built with ❤️ using Next.js 14 and Tailwind CSS**
