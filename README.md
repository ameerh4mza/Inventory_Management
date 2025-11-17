# Inventory Management System

A modern, full-stack inventory management application built with Next.js, featuring user authentication, real-time dashboard analytics, and comprehensive product management capabilities.

![Next.js](https://img.shields.io/badge/Next.js-16.0.1-black)
![React](https://img.shields.io/badge/React-19.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Prisma](https://img.shields.io/badge/Prisma-6.18.0-green)
![Stack Auth](https://img.shields.io/badge/Stack%20Auth-2.8.48-purple)

## 🚀 Features

### Authentication & Security

- **Stack Auth Integration** - Secure authentication with session management
- **Email/Password Sign In** - Traditional authentication method
- **Protected Routes** - Automatic redirect for unauthenticated users
- **User Session Persistence** - Maintains login state across browser sessions

### Dashboard & Analytics

- **Real-time Metrics** - Total products, inventory value, low stock alerts
- **Interactive Charts** - Weekly product addition trends using Recharts
- **Stock Level Visualization** - Color-coded stock status indicators
- **Efficiency Analytics** - Percentage-based stock distribution

### Product Management

- **Full CRUD Operations** - Create, read, update, and delete products
- **Bulk Delete Functionality** - Select multiple products for batch deletion
- **Advanced Search** - Product name search with real-time filtering
- **Pagination** - Efficient data loading for large inventories
- **Form Validation** - Zod-powered schema validation

### Inventory Features

- **Stock Tracking** - Real-time quantity monitoring
- **Low Stock Alerts** - Configurable stock threshold warnings
- **SKU Management** - Optional product identification codes
- **Price Management** - Decimal precision pricing with currency formatting

## 🛠️ Tech Stack

### Frontend

- **Next.js 16** - React framework with App Router
- **React 19** - Latest React features and optimizations
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Recharts** - Responsive chart components

### Backend & Database

- **Next.js API Routes** - Server-side functionality
- **Prisma ORM** - Database toolkit and query builder
- **PostgreSQL** - Production database (Neon)
- **Server Actions** - Form handling without API routes

### Authentication & State

- **Stack Auth** - Complete authentication solution
- **Next.js Middleware** - Route protection and redirects

### Development Tools

- **ESLint** - Code linting and formatting
- **TSX** - TypeScript execution for scripts
- **Prisma Migrate** - Database schema management

## 📦 Installation

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database (or Neon account)
- Stack Auth project setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/inventory-management.git
cd inventory-management
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/inventory_db"

# Stack Auth Configuration
NEXT_PUBLIC_STACK_PROJECT_ID="your_project_id"
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY="your_publishable_key"
STACK_SECRET_SERVER_KEY="your_secret_key"
```

### 4. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Seed the database with sample data (optional)
npm run seed
```

### 5. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## 📱 Application Structure

```
src/
├── app/                    # Next.js App Router
│   ├── add-product/       # Add new product page
│   ├── dashboard/         # Main dashboard with analytics
│   ├── inventory/         # Product listing and management
│   ├── settings/          # User account settings
│   ├── sign-in/          # Authentication page
│   └── handler/          # Stack Auth handler
├── components/            # Reusable UI components
│   ├── Sidebar.tsx       # Navigation sidebar
│   ├── products-chart.tsx # Analytics chart component
│   └── pagination.tsx    # Table pagination
├── lib/                  # Utility libraries
│   ├── auth.ts          # Authentication helpers
│   ├── prisma.ts        # Database configuration
│   └── products.ts      # Product CRUD operations
├── prisma/              # Database schema and migrations
│   ├── schema.prisma    # Database schema
│   ├── migrations/      # Database migrations
│   └── seed.ts         # Sample data seeder
└── stack/              # Stack Auth configuration
    ├── client.tsx      # Client-side auth config
    └── server.tsx      # Server-side auth config
```

## 🔧 Key Components

### Dashboard Features

- **Metrics Cards** - Total products, inventory value, low stock count
- **Weekly Trends Chart** - Visual representation of product additions
- **Stock Level Indicators** - Color-coded status for quick identification
- **Recent Products** - Latest additions to inventory

### Product Management

- **Add Products** - Form with validation for new inventory items
- **Bulk Operations** - Checkbox selection for multiple product actions
- **Search & Filter** - Real-time product search functionality
- **Pagination** - Efficient loading for large datasets

### Authentication Flow

- **Public Landing Page** - Welcome page with sign-in option
- **Protected Routes** - Automatic redirects for unauthorized access
- **Session Management** - Persistent login state with Stack Auth

## 🗄️ Database Schema

The application uses a single `Product` model with the following structure:

```prisma
model Product {
  id         String   @id @default(cuid())
  userId     String   // Stack Auth User ID
  name       String
  sku        String?  @unique
  price      Decimal  @db.Decimal(12,2)
  quantity   Int      @default(0)
  lowStockAt Int?
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt

  @@index([userId, name])
  @@index([createdAt])
}
```

### Key Features:

- **Multi-user Support** - Products isolated by `userId`
- **Flexible Pricing** - Decimal precision for accurate pricing
- **Stock Thresholds** - Configurable low stock alerts
- **Audit Trail** - Created and updated timestamps
- **Performance** - Optimized indexes for common queries

## 🚀 Deployment

### Build the Application

```bash
npm run build
```

### Environment Variables for Production

Ensure all environment variables are set in your production environment:

- `DATABASE_URL` - Production PostgreSQL connection string
- Stack Auth configuration variables
- Any additional production-specific settings

### Platform Deployment

This application is optimized for deployment on:

- **Vercel** - Seamless Next.js deployment
- **Railway** - Full-stack deployment with database
- **Docker** - Containerized deployment option

## 🧪 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run seed         # Populate database with sample data
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Stack Auth Documentation](https://docs.stack-auth.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 📧 Support

For support, email your-email@example.com or open an issue on GitHub.

---

**Built with ❤️ using Next.js and modern web technologies**
