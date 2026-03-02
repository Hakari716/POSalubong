# POSalubong

A modern Point of Sale (POS) system website for small businesses built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Dashboard**: Overview of products, inventory, and cart statistics
- **Products Management**: Browse and manage products with categories
- **Shopping Cart**: Add/remove items and manage quantities
- **Checkout**: Complete order processing with billing and payment forms
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-time Updates**: Instant cart and inventory updates

## Tech Stack

- **React 18**: UI framework
- **TypeScript**: Type-safe JavaScript
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS transformation

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The application will open in your browser at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── Header.tsx       # Top navigation bar
│   ├── Sidebar.tsx      # Main navigation menu
│   ├── Dashboard.tsx    # Dashboard overview
│   ├── Products.tsx     # Product catalog
│   ├── Cart.tsx         # Shopping cart view
│   └── Checkout.tsx     # Checkout form
├── App.tsx              # Main application component
├── types.ts             # TypeScript interfaces
├── main.tsx             # React entry point
└── index.css            # Global styles
```

## Components

### Dashboard
Displays key metrics:
- Total products
- Inventory count
- Cart items
- Cart total value

### Products
- Product listing with filtering by category
- Add to cart functionality
- Quantity selection
- Stock status display

### Cart
- View all cart items
- Update quantities
- Remove items
- Order summary with tax calculation

### Checkout
- Billing information form
- Payment details form
- Order review
- Total calculation

## Future Enhancements

- User authentication and management
- Order history and invoicing
- Payment gateway integration
- Inventory management
- Sales reports and analytics
- Multi-currency support
- Barcode scanning

## License

MIT License - feel free to use this project for your business
