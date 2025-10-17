# 🚀 UniCart Backend Setup Guide

This guide will help you set up the complete backend infrastructure for UniCart, replacing the local storage with a full PostgreSQL database, JWT authentication, and REST API.

## 📋 Prerequisites

Before starting, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **PostgreSQL** (v13 or higher)
- **npm** or **yarn**

## 🔧 Installation Steps

### 1. Install Dependencies

```bash
cd unicart
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```bash
cp env.example .env
```

Edit the `.env` file with your actual values:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/unicart_db"

# JWT
JWT_SECRET="your-super-secret-jwt-key-here-make-it-long-and-random"
JWT_EXPIRES_IN="7d"

# Email Configuration (using Gmail SMTP as example)
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-app-password"
EMAIL_FROM="UniCart <noreply@unicart.com>"

# App Configuration
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret"

# Admin Configuration
ADMIN_EMAIL="admin@unicart.com"
ADMIN_PASSWORD="Admin@123"
```

### 3. Database Setup

#### Create PostgreSQL Database

```sql
-- Connect to PostgreSQL as superuser
CREATE DATABASE unicart_db;
CREATE USER unicart_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE unicart_db TO unicart_user;
```

#### Generate Prisma Client

```bash
npm run db:generate
```

#### Push Database Schema

```bash
npm run db:push
```

#### Seed Database

```bash
npm run db:seed
```

### 4. Start Development Server

```bash
npm run dev
```

Your backend API will be available at `http://localhost:3000/api`

## 🗄️ Database Schema

### Core Models

#### User
- **Authentication**: Email/password with JWT tokens
- **Roles**: USER, ADMIN
- **Profile**: Name, phone, address

#### Product
- **Details**: Name, description, price, images
- **Inventory**: Stock management, in-stock status
- **Marketing**: Featured products, discounts
- **Relations**: Categories, reviews, orders

#### Category
- **Organization**: Hierarchical product categorization
- **Metadata**: Slug, description, icons, colors

#### Cart & Wishlist
- **User-specific**: Persistent across sessions
- **Real-time**: Stock validation and pricing

#### Order Management
- **Complete lifecycle**: Pending → Confirmed → Shipped → Delivered
- **Payment tracking**: Status and method
- **Address management**: Shipping and billing

#### Reviews & Ratings
- **User feedback**: Star ratings and comments
- **Product analytics**: Average ratings and review counts
- **Verification**: Order-based review validation

## 🔐 Authentication System

### JWT Implementation
- **Secure tokens**: HttpOnly cookies for client-side storage
- **Token expiry**: Configurable expiration (default: 7 days)
- **Role-based access**: User and Admin permissions

### Password Security
- **Hashing**: bcryptjs with salt rounds (12)
- **Validation**: Strong password requirements
- **Reset functionality**: Secure password reset flow

## 📧 Email System

### Templates
- **Welcome emails**: New user registration
- **Order confirmations**: Purchase confirmations
- **Password resets**: Secure reset links

### Configuration
- **SMTP support**: Gmail, SendGrid, custom SMTP
- **Template engine**: HTML email templates
- **Error handling**: Graceful email failure handling

## 🛡️ Security Features

### API Security
- **Input validation**: Zod schema validation
- **Rate limiting**: Request throttling
- **CORS configuration**: Cross-origin security
- **SQL injection protection**: Prisma ORM

### Data Protection
- **Password hashing**: bcryptjs with salt
- **JWT security**: Signed tokens with expiration
- **Environment variables**: Sensitive data protection

## 📊 API Endpoints

### Authentication
```
POST /api/auth/register    - User registration
POST /api/auth/login       - User login
POST /api/auth/logout      - User logout
GET  /api/auth/me          - Get current user
PUT  /api/auth/me          - Update profile
```

### Products
```
GET  /api/products         - Get products (with filtering)
GET  /api/products/[id]    - Get single product
GET  /api/categories       - Get categories
```

### Shopping
```
GET  /api/cart             - Get cart items
POST /api/cart             - Add to cart
PUT  /api/cart/[id]        - Update cart item
DELETE /api/cart/[id]      - Remove cart item
DELETE /api/cart/clear     - Clear entire cart

GET  /api/wishlist         - Get wishlist
POST /api/wishlist         - Add to wishlist
DELETE /api/wishlist/[id]  - Remove from wishlist
DELETE /api/wishlist/clear - Clear wishlist
```

### Orders
```
GET  /api/orders           - Get user orders
POST /api/orders           - Create order
GET  /api/orders/[id]      - Get order details
```

### Admin (Admin role required)
```
GET  /api/admin/products   - Get all products
POST /api/admin/products   - Create product
PUT  /api/admin/products/[id] - Update product
DELETE /api/admin/products/[id] - Delete product

GET  /api/admin/orders     - Get all orders
PUT  /api/admin/orders/[id] - Update order status

GET  /api/admin/dashboard  - Get dashboard stats
```

## 🔍 Query Parameters

### Product Filtering
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12)
- `category` - Filter by category slug
- `search` - Search in name, description, brand
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `brand` - Filter by brand
- `sortBy` - Sort field (name, price, rating, createdAt)
- `sortOrder` - Sort direction (asc, desc)

### Order Management
- `status` - Filter by order status
- `search` - Search by order number, customer name/email

## 🧪 Testing the API

### Using curl

```bash
# Register a new user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get products
curl http://localhost:3000/api/products

# Add to cart (requires authentication)
curl -X POST http://localhost:3000/api/cart \
  -H "Content-Type: application/json" \
  -H "Cookie: auth-token=your-jwt-token" \
  -d '{"productId":"product-id","quantity":1}'
```

### Using Postman

1. Import the API collection
2. Set up environment variables
3. Test authentication flow
4. Test protected endpoints

## 🚀 Production Deployment

### Environment Variables
Ensure all production environment variables are set:
- Strong JWT secrets
- Production database URL
- Email service credentials
- Secure admin credentials

### Database Migration
```bash
npm run db:migrate
```

### Build and Deploy
```bash
npm run build
npm start
```

## 🔧 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check PostgreSQL is running
   - Verify DATABASE_URL format
   - Ensure database exists

2. **JWT Token Issues**
   - Check JWT_SECRET is set
   - Verify token expiration
   - Check cookie settings

3. **Email Not Sending**
   - Verify SMTP credentials
   - Check email service settings
   - Review firewall settings

4. **Prisma Errors**
   - Run `npm run db:generate`
   - Check schema syntax
   - Verify database permissions

### Logs and Debugging

Enable detailed logging in development:
```env
NODE_ENV=development
```

Check Prisma logs:
```bash
npm run db:studio
```

## 📚 Additional Resources

- [Prisma Documentation](https://www.prisma.io/docs/)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
- [JWT Best Practices](https://tools.ietf.org/html/rfc7519)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## 🆘 Support

If you encounter any issues:

1. Check the troubleshooting section
2. Review the error logs
3. Verify your environment configuration
4. Ensure all dependencies are installed

---

**🎉 Congratulations!** Your UniCart backend is now fully operational with a production-ready database, authentication system, and REST API!
