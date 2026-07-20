# Aviron E-Commerce Store

A modern, full-stack e-commerce application built with Next.js 14, MongoDB, NextAuth, and Tailwind CSS.

## 🚀 Features

- **Customer Features:**
  - Product browsing with search and category filtering
  - Shopping cart with persistent storage (Zustand + LocalStorage)
  - User authentication (login/register)
  - Checkout process with order creation
  - Order tracking dashboard

- **Admin Features:**
  - Admin dashboard with statistics
  - Product management (add/view products)
  - Order management and tracking
  - Role-based access control

- **Technical Features:**
  - Server-side rendering with Next.js 14
  - MongoDB database with Mongoose ODM
  - NextAuth for authentication
  - Tailwind CSS for styling
  - TypeScript for type safety
  - Responsive design

## 🛠️ Tech Stack

- **Frontend:** Next.js 14, React, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes, MongoDB, Mongoose
- **Authentication:** NextAuth.js
- **State Management:** Zustand
- **Icons:** React Icons (Feather Icons)
- **Styling:** Tailwind CSS

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd aviron
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Your `.env.local` file is already configured with:
   ```
   MONGODB_URI=mongodb://Ali:v2m5fYbF6jCGPdy1@ac-hebffgg-shard-00-00.o6ldh7d.mongodb.net:27017,ac-hebffgg-shard-00-01.o6ldh7d.mongodb.net:27017,ac-hebffgg-shard-00-02.o6ldh7d.mongodb.net:27017/bella?ssl=true&replicaSet=atlas-2ndywi-shard-0&authSource=admin&appName=Cluster0
   NEXTAUTH_SECRET=M_Yousaf_secret_key121!
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Initialize the database:**
   ```bash
   npm run dev
   ```
   Then visit: `http://localhost:3000/api/setup` (POST request) to seed the database with sample data.

   Or use curl:
   ```bash
   curl -X POST http://localhost:3000/api/setup
   ```

## 🎯 Quick Start

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Access the application:**
   - Customer Store: `http://localhost:3000`
   - Admin Panel: `http://localhost:3000/admin/dashboard`
   - Login Page: `http://localhost:3000/login`

3. **Test Accounts:**
   - **Customer:** `test@test.com` / `123456`
   - **Admin:** `admin@test.com` / `admin123`

## 📁 Project Structure

```
src/
├── app/
│   ├── (admin)/           # Admin routes group
│   │   ├── admin/
│   │   │   ├── dashboard/ # Admin dashboard
│   │   │   ├── products/  # Product management
│   │   │   └── orders/    # Order management
│   │   └── layout.tsx     # Admin layout with sidebar
│   ├── (auth)/            # Auth routes group
│   │   └── login/         # Login/register page
│   ├── (customer)/        # Customer routes group
│   │   ├── cart/          # Shopping cart
│   │   ├── checkout/      # Checkout process
│   │   ├── dashboard/     # Customer dashboard
│   │   ├── page.tsx       # Home page (product listing)
│   │   └── layout.tsx     # Customer layout with navbar/footer
│   ├── api/               # API routes
│   │   ├── auth/          # NextAuth configuration
│   │   ├── products/      # Product CRUD operations
│   │   ├── orders/        # Order management
│   │   └── setup/         # Database initialization
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Root layout
├── components/
│   └── shared/            # Shared components
│       ├── Navbar.tsx     # Navigation bar
│       ├── Footer.tsx     # Footer component
│       └── Providers.tsx  # Context providers
├── lib/                   # Utility libraries
│   ├── mongodb.ts         # Database connection
│   └── utils.ts           # Utility functions
├── models/                # Database models
│   ├── User.ts            # User model
│   ├── Product.ts         # Product model
│   └── Order.ts           # Order model
├── store/                 # State management
│   └── useCartStore.ts    # Shopping cart store
└── types/                 # TypeScript definitions
    ├── index.ts           # General types
    └── next-auth.d.ts     # NextAuth type extensions
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/[...nextauth]` - NextAuth handlers

### Products
- `GET /api/products` - Get all products (with filtering)
- `POST /api/products` - Create new product (admin only)

### Orders
- `POST /api/orders` - Create new order

### Setup
- `POST /api/setup` - Initialize database with sample data

## 🎨 Key Features Explained

### 1. Authentication System
- NextAuth.js with credentials provider
- Role-based access (customer/admin)
- Protected routes and API endpoints

### 2. Shopping Cart
- Persistent cart using Zustand + LocalStorage
- Add/remove items with quantity management
- Real-time cart counter in navbar

### 3. Product Management
- Admin can add products with images
- Category-based filtering
- Search functionality
- Stock management

### 4. Order System
- Complete checkout process
- Order creation and tracking
- Admin order management

### 5. Responsive Design
- Mobile-first approach
- Tailwind CSS for styling
- Modern UI components

## 🚀 Deployment

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Start production server:**
   ```bash
   npm start
   ```

## 📝 Usage Instructions

### For Customers:
1. Browse products on the home page
2. Use search and category filters
3. Add items to cart
4. Register/login to checkout
5. Complete purchase and track orders

### For Admins:
1. Login with admin credentials
2. Access admin panel at `/admin/dashboard`
3. Add new products via Products page
4. Monitor orders and statistics

## 🔒 Security Features

- Password validation
- Role-based access control
- Protected API routes
- Input sanitization
- CSRF protection via NextAuth

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.