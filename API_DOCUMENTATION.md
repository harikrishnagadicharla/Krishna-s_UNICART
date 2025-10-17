# 📚 UniCart API Documentation

Complete REST API documentation for the UniCart e-commerce platform backend.

## 🌐 Base URL
```
http://localhost:3000/api
```

## 🔐 Authentication

All protected endpoints require a valid JWT token sent via HttpOnly cookie or Authorization header.

### Authentication Flow
1. Register/Login to receive JWT token
2. Token is automatically stored in HttpOnly cookie
3. Include token in subsequent requests

## 📋 API Endpoints

### 🔑 Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "address": "123 Main St, City, State 12345"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "USER",
      "phone": "+1234567890",
      "address": "123 Main St, City, State 12345",
      "createdAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "jwt_token"
  }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
```

#### Update Profile
```http
PUT /api/auth/me
Content-Type: application/json

{
  "name": "John Smith",
  "phone": "+1987654321",
  "address": "456 Oak Ave, New City, State 54321"
}
```

#### Logout
```http
POST /api/auth/logout
```

### 🛍️ Products

#### Get Products (with filtering)
```http
GET /api/products?page=1&limit=12&category=electronics&search=phone&minPrice=100&maxPrice=500&sortBy=price&sortOrder=asc
```

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12)
- `category` - Category slug filter
- `search` - Search in name, description, brand
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `brand` - Brand filter
- `sortBy` - Sort field (name, price, rating, createdAt)
- `sortOrder` - Sort direction (asc, desc)

**Response:**
```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": {
    "products": [
      {
        "id": "product_id",
        "name": "Wireless Headphones Pro",
        "description": "Premium noise-cancelling...",
        "price": 199.99,
        "originalPrice": 249.99,
        "discount": 20,
        "category": {
          "id": "category_id",
          "name": "Electronics",
          "slug": "electronics"
        },
        "brand": "AudioTech",
        "image": "https://images.unsplash.com/...",
        "stock": 15,
        "rating": 4.8,
        "reviewsCount": 124,
        "featured": true,
        "inStock": true
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 12,
      "total": 50,
      "pages": 5,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

#### Get Single Product
```http
GET /api/products/[id]
```

**Response:**
```json
{
  "success": true,
  "message": "Product retrieved successfully",
  "data": {
    "id": "product_id",
    "name": "Wireless Headphones Pro",
    "description": "Premium noise-cancelling...",
    "price": 199.99,
    "category": {
      "id": "category_id",
      "name": "Electronics",
      "slug": "electronics"
    },
    "reviews": [
      {
        "id": "review_id",
        "rating": 5,
        "comment": "Excellent product!",
        "user": {
          "id": "user_id",
          "name": "John Doe"
        },
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "rating": 4.8,
    "reviewsCount": 124
  }
}
```

### 📂 Categories

#### Get Categories
```http
GET /api/categories
```

**Response:**
```json
{
  "success": true,
  "message": "Categories retrieved successfully",
  "data": [
    {
      "id": "category_id",
      "name": "Electronics",
      "slug": "electronics",
      "description": "Latest gadgets and electronic devices",
      "icon": "Laptop",
      "color": "bg-blue-500",
      "_count": {
        "products": 25
      }
    }
  ]
}
```

### 🛒 Cart Management

#### Get Cart Items
```http
GET /api/cart
```

**Response:**
```json
{
  "success": true,
  "message": "Cart retrieved successfully",
  "data": {
    "items": [
      {
        "id": "cart_item_id",
        "quantity": 2,
        "product": {
          "id": "product_id",
          "name": "Wireless Headphones Pro",
          "price": 199.99,
          "image": "https://images.unsplash.com/...",
          "category": {
            "name": "Electronics"
          }
        }
      }
    ],
    "totalItems": 2,
    "totalPrice": 399.98
  }
}
```

#### Add to Cart
```http
POST /api/cart
Content-Type: application/json

{
  "productId": "product_id",
  "quantity": 1
}
```

#### Update Cart Item
```http
PUT /api/cart/[cart_item_id]
Content-Type: application/json

{
  "quantity": 3
}
```

#### Remove Cart Item
```http
DELETE /api/cart/[cart_item_id]
```

#### Clear Cart
```http
DELETE /api/cart/clear
```

### ❤️ Wishlist Management

#### Get Wishlist
```http
GET /api/wishlist
```

#### Add to Wishlist
```http
POST /api/wishlist
Content-Type: application/json

{
  "productId": "product_id"
}
```

#### Remove from Wishlist
```http
DELETE /api/wishlist/[wishlist_item_id]
```

#### Clear Wishlist
```http
DELETE /api/wishlist/clear
```

### 📦 Orders

#### Get User Orders
```http
GET /api/orders?page=1&limit=10
```

**Response:**
```json
{
  "success": true,
  "message": "Orders retrieved successfully",
  "data": {
    "orders": [
      {
        "id": "order_id",
        "orderNumber": "ORD-ABC123",
        "status": "DELIVERED",
        "totalAmount": 399.98,
        "createdAt": "2024-01-01T00:00:00.000Z",
        "orderItems": [
          {
            "id": "order_item_id",
            "quantity": 2,
            "price": 199.99,
            "product": {
              "id": "product_id",
              "name": "Wireless Headphones Pro",
              "image": "https://images.unsplash.com/...",
              "category": {
                "name": "Electronics"
              }
            }
          }
        ]
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 5,
      "pages": 1,
      "hasNext": false,
      "hasPrev": false
    }
  }
}
```

#### Create Order
```http
POST /api/orders
Content-Type: application/json

{
  "shippingAddress": {
    "firstName": "John",
    "lastName": "Doe",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "phone": "+1234567890"
  },
  "billingAddress": {
    "firstName": "John",
    "lastName": "Doe",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "phone": "+1234567890"
  },
  "paymentMethod": "credit_card",
  "notes": "Please leave at front door"
}
```

#### Get Order Details
```http
GET /api/orders/[order_id]
```

### 👨‍💼 Admin Endpoints

*All admin endpoints require ADMIN role*

#### Get All Products (Admin)
```http
GET /api/admin/products?page=1&limit=10&search=headphones
```

#### Create Product (Admin)
```http
POST /api/admin/products
Content-Type: application/json

{
  "name": "New Product",
  "description": "Product description",
  "price": 99.99,
  "originalPrice": 129.99,
  "discount": 23,
  "categoryId": "category_id",
  "brand": "Brand Name",
  "image": "https://images.unsplash.com/...",
  "images": ["https://images.unsplash.com/...", "https://images.unsplash.com/..."],
  "stock": 50,
  "featured": false
}
```

#### Update Product (Admin)
```http
PUT /api/admin/products/[product_id]
Content-Type: application/json

{
  "name": "Updated Product Name",
  "price": 89.99,
  "stock": 25
}
```

#### Delete Product (Admin)
```http
DELETE /api/admin/products/[product_id]
```

#### Get All Orders (Admin)
```http
GET /api/admin/orders?page=1&limit=10&status=PENDING&search=john
```

#### Update Order Status (Admin)
```http
PUT /api/admin/orders/[order_id]
Content-Type: application/json

{
  "status": "SHIPPED",
  "trackingNumber": "TRACK123456789"
}
```

#### Get Dashboard Stats (Admin)
```http
GET /api/admin/dashboard?period=month
```

**Response:**
```json
{
  "success": true,
  "message": "Dashboard data retrieved successfully",
  "data": {
    "overview": {
      "totalUsers": 150,
      "totalProducts": 25,
      "totalOrders": 89,
      "totalRevenue": 15750.50,
      "revenueChange": 12.5,
      "orderChange": 8.3
    },
    "recentOrders": [
      {
        "id": "order_id",
        "orderNumber": "ORD-ABC123",
        "status": "PENDING",
        "totalAmount": 199.99,
        "user": {
          "name": "John Doe",
          "email": "john@example.com"
        },
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "lowStockProducts": [
      {
        "id": "product_id",
        "name": "Product Name",
        "stock": 2,
        "category": {
          "name": "Electronics"
        }
      }
    ],
    "topSellingProducts": [
      {
        "id": "product_id",
        "name": "Best Seller",
        "price": 99.99,
        "_count": {
          "orderItems": 45
        }
      }
    ],
    "ordersByStatus": [
      {
        "status": "PENDING",
        "_count": {
          "status": 12
        }
      }
    ],
    "period": "month"
  }
}
```

## 📝 Error Responses

### Validation Error
```json
{
  "success": false,
  "message": "Validation failed",
  "error": [
    {
      "code": "invalid_type",
      "expected": "string",
      "received": "undefined",
      "path": ["email"],
      "message": "Email is required"
    }
  ],
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Authentication Error
```json
{
  "success": false,
  "message": "Unauthorized",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Not Found Error
```json
{
  "success": false,
  "message": "Product not found",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Server Error
```json
{
  "success": false,
  "message": "Internal server error",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🔒 HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication required)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

## 📊 Rate Limiting

- **Authentication endpoints**: 5 requests per minute
- **Product endpoints**: 100 requests per minute
- **Cart/Wishlist endpoints**: 50 requests per minute
- **Order endpoints**: 10 requests per minute
- **Admin endpoints**: 20 requests per minute

## 🧪 Testing

### Using curl
```bash
# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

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
3. Test the authentication flow first
4. Use the returned token for protected endpoints

## 📱 Frontend Integration

### Fetch API Example
```javascript
// Get products with filtering
const getProducts = async (filters = {}) => {
  const params = new URLSearchParams(filters);
  const response = await fetch(`/api/products?${params}`);
  const data = await response.json();
  return data;
};

// Add to cart
const addToCart = async (productId, quantity) => {
  const response = await fetch('/api/cart', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ productId, quantity }),
  });
  const data = await response.json();
  return data;
};
```

## 🚀 Production Considerations

1. **Environment Variables**: Set all production environment variables
2. **Database**: Use production PostgreSQL instance
3. **JWT Secrets**: Use strong, unique secrets
4. **Email Service**: Configure production SMTP service
5. **Rate Limiting**: Implement proper rate limiting
6. **CORS**: Configure CORS for production domains
7. **SSL**: Use HTTPS in production
8. **Monitoring**: Set up API monitoring and logging

---

**📚 This documentation covers all available API endpoints for the UniCart backend. For setup instructions, see [BACKEND_SETUP.md](./BACKEND_SETUP.md)**
