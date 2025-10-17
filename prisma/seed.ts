import { PrismaClient } from '@prisma/client'
import { hashPassword } from '../lib/auth'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create admin user
  const adminPassword = await hashPassword(process.env.ADMIN_PASSWORD || 'Admin@123')
  
  const adminUser = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@unicart.com' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@unicart.com',
      name: 'Admin User',
      password: adminPassword,
      role: 'ADMIN',
      phone: '+1234567890',
      address: '123 Admin Street, Admin City, AC 12345',
    },
  })

  console.log('✅ Admin user created:', adminUser.email)

  // Create categories
  const categories = [
    {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Latest gadgets and electronic devices',
      icon: 'Laptop',
      color: 'bg-blue-500',
    },
    {
      name: 'Fashion',
      slug: 'fashion',
      description: 'Trendy clothing and accessories',
      icon: 'Shirt',
      color: 'bg-pink-500',
    },
    {
      name: 'Home & Living',
      slug: 'home-living',
      description: 'Everything for your home',
      icon: 'Home',
      color: 'bg-green-500',
    },
    {
      name: 'Sports',
      slug: 'sports',
      description: 'Fitness and sports equipment',
      icon: 'Dumbbell',
      color: 'bg-orange-500',
    },
    {
      name: 'Beauty',
      slug: 'beauty',
      description: 'Cosmetics and personal care',
      icon: 'Sparkles',
      color: 'bg-purple-500',
    },
    {
      name: 'Books',
      slug: 'books',
      description: 'Books and magazines',
      icon: 'BookOpen',
      color: 'bg-indigo-500',
    },
  ]

  const createdCategories = []
  for (const category of categories) {
    const created = await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    })
    createdCategories.push(created)
  }

  console.log('✅ Categories created:', createdCategories.length)

  // Create products
  const products = [
    {
      name: 'Wireless Headphones Pro',
      description: 'Premium noise-cancelling wireless headphones with 30-hour battery life. Features advanced noise cancellation technology, crystal clear sound quality, and comfortable over-ear design.',
      price: 199.99,
      originalPrice: 249.99,
      discount: 20,
      categoryId: createdCategories[0].id, // Electronics
      brand: 'AudioTech',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=600&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=600&fit=crop',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=600&fit=crop',
      ],
      stock: 15,
      featured: true,
    },
    {
      name: 'Smart Watch Ultra',
      description: 'Advanced fitness tracking with heart rate monitor and GPS. Water-resistant design, 7-day battery life, and comprehensive health monitoring features.',
      price: 349.99,
      categoryId: createdCategories[0].id, // Electronics
      brand: 'TechWear',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=600&fit=crop',
      stock: 8,
      featured: true,
    },
    {
      name: 'Designer Handbag',
      description: 'Elegant leather handbag with multiple compartments. Handcrafted from premium Italian leather with gold hardware accents.',
      price: 159.99,
      originalPrice: 199.99,
      discount: 25,
      categoryId: createdCategories[1].id, // Fashion
      brand: 'LuxeStyle',
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=600&fit=crop',
      stock: 3,
      featured: true,
    },
    {
      name: 'Modern Coffee Maker',
      description: 'Programmable coffee maker with thermal carafe. 12-cup capacity, auto-shutoff, and built-in water filtration system.',
      price: 89.99,
      categoryId: createdCategories[2].id, // Home & Living
      brand: 'BrewMaster',
      image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=600&fit=crop',
      stock: 12,
      featured: true,
    },
    {
      name: 'Yoga Mat Premium',
      description: 'Extra thick non-slip yoga mat with carrying strap. 6mm thickness, eco-friendly materials, and superior grip technology.',
      price: 39.99,
      categoryId: createdCategories[3].id, // Sports
      brand: 'FitLife',
      image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=600&fit=crop',
      stock: 2,
      featured: false,
    },
    {
      name: 'Skincare Set',
      description: 'Complete skincare routine with natural ingredients. Includes cleanser, toner, serum, and moisturizer for all skin types.',
      price: 79.99,
      originalPrice: 99.99,
      discount: 20,
      categoryId: createdCategories[4].id, // Beauty
      brand: 'GlowEssence',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=600&fit=crop',
      stock: 20,
      featured: true,
    },
    {
      name: 'Bestselling Novel Collection',
      description: 'Set of 5 bestselling contemporary novels. Perfect for book lovers and literature enthusiasts.',
      price: 49.99,
      categoryId: createdCategories[5].id, // Books
      brand: 'BookHaven',
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&h=600&fit=crop',
      stock: 25,
      featured: false,
    },
    {
      name: '4K Action Camera',
      description: 'Waterproof action camera with 4K video recording. Built-in image stabilization, voice control, and 2-inch touchscreen.',
      price: 279.99,
      categoryId: createdCategories[0].id, // Electronics
      brand: 'ProCapture',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=600&fit=crop',
      stock: 10,
      featured: true,
    },
    {
      name: 'Wireless Earbuds Pro',
      description: 'True wireless earbuds with active noise cancellation. 8-hour battery life, wireless charging case, and premium sound quality.',
      price: 129.99,
      originalPrice: 179.99,
      discount: 28,
      categoryId: createdCategories[0].id, // Electronics
      brand: 'AudioTech',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&h=600&fit=crop',
      stock: 18,
      featured: false,
    },
    {
      name: 'Running Shoes Elite',
      description: 'Lightweight running shoes with responsive cushioning. Breathable mesh upper, durable rubber outsole, and advanced arch support.',
      price: 119.99,
      categoryId: createdCategories[3].id, // Sports
      brand: 'RunPro',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=600&fit=crop',
      stock: 14,
      featured: false,
    },
    {
      name: 'Leather Wallet',
      description: 'Genuine leather bifold wallet with RFID protection. Multiple card slots, bill compartment, and coin pocket.',
      price: 45.99,
      categoryId: createdCategories[1].id, // Fashion
      brand: 'LuxeStyle',
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=600&fit=crop',
      stock: 22,
      featured: false,
    },
    {
      name: 'Desk Lamp LED',
      description: 'Adjustable LED desk lamp with multiple brightness levels. USB charging port, touch controls, and eye-friendly lighting.',
      price: 59.99,
      originalPrice: 79.99,
      discount: 25,
      categoryId: createdCategories[2].id, // Home & Living
      brand: 'BrightSpace',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=600&fit=crop',
      stock: 16,
      featured: false,
    },
    {
      name: 'Organic Face Serum',
      description: 'Anti-aging face serum with vitamin C and hyaluronic acid. Natural ingredients, suitable for all skin types, and cruelty-free.',
      price: 49.99,
      categoryId: createdCategories[4].id, // Beauty
      brand: 'GlowEssence',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=600&fit=crop',
      stock: 30,
      featured: false,
    },
    {
      name: 'Cookbook Collection',
      description: 'Set of 3 bestselling cookbooks for home chefs. Includes recipes for beginners to advanced cooking techniques.',
      price: 39.99,
      categoryId: createdCategories[5].id, // Books
      brand: 'BookHaven',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&h=600&fit=crop',
      stock: 12,
      featured: false,
    },
    {
      name: 'Bluetooth Speaker',
      description: 'Portable waterproof Bluetooth speaker with 360° sound. 12-hour battery life, wireless connectivity, and rugged design.',
      price: 79.99,
      categoryId: createdCategories[0].id, // Electronics
      brand: 'AudioTech',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=600&fit=crop',
      stock: 9,
      featured: false,
    },
    {
      name: 'Winter Jacket',
      description: 'Warm insulated winter jacket with water-resistant coating. Hooded design, multiple pockets, and temperature rating to -20°F.',
      price: 189.99,
      originalPrice: 249.99,
      discount: 24,
      categoryId: createdCategories[1].id, // Fashion
      brand: 'OutdoorGear',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop',
      stock: 6,
      featured: false,
    },
    {
      name: 'Kitchen Knife Set',
      description: 'Professional 8-piece stainless steel knife set with block. Sharp, durable blades with ergonomic handles for comfortable use.',
      price: 149.99,
      categoryId: createdCategories[2].id, // Home & Living
      brand: 'ChefPro',
      image: 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500&h=600&fit=crop',
      stock: 7,
      featured: false,
    },
    {
      name: 'Resistance Bands Set',
      description: '5-piece resistance band set for home workouts. Different resistance levels, door anchor, and exercise guide included.',
      price: 29.99,
      categoryId: createdCategories[3].id, // Sports
      brand: 'FitLife',
      image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500&h=600&fit=crop',
      stock: 24,
      featured: false,
    },
  ]

  for (const product of products) {
    await prisma.product.create({
      data: product,
    })
  }

  console.log('✅ Products created:', products.length)

  // Create some sample users
  const sampleUsers = [
    {
      email: 'john.doe@example.com',
      name: 'John Doe',
      password: await hashPassword('password123'),
      phone: '+1234567891',
      address: '456 Main St, New York, NY 10001',
    },
    {
      email: 'jane.smith@example.com',
      name: 'Jane Smith',
      password: await hashPassword('password123'),
      phone: '+1234567892',
      address: '789 Oak Ave, Los Angeles, CA 90210',
    },
  ]

  for (const user of sampleUsers) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: user,
    })
  }

  console.log('✅ Sample users created:', sampleUsers.length)

  console.log('🎉 Database seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
