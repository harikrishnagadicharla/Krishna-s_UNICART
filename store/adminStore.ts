import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface AdminProduct {
  id: string
  name: string
  price: number
  description: string
  category: string
  image: string
  stock: number
  createdAt: string
  updatedAt: string
}

interface AdminStore {
  products: AdminProduct[]
  addProduct: (product: Omit<AdminProduct, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateProduct: (id: string, product: Partial<AdminProduct>) => void
  deleteProduct: (id: string) => void
  getProduct: (id: string) => AdminProduct | undefined
  getLowStockProducts: () => AdminProduct[]
  getTotalRevenue: () => number
  getTotalOrders: () => number
}

const initialProducts: AdminProduct[] = [
  {
    id: '1',
    name: 'Wireless Headphones Pro',
    price: 199.99,
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=600&fit=crop',
    stock: 15,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Smart Watch Ultra',
    price: 349.99,
    description: 'Advanced fitness tracking with heart rate monitor and GPS',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=600&fit=crop',
    stock: 8,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Designer Handbag',
    price: 159.99,
    description: 'Elegant leather handbag with multiple compartments',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=600&fit=crop',
    stock: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Modern Coffee Maker',
    price: 89.99,
    description: 'Programmable coffee maker with thermal carafe',
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=600&fit=crop',
    stock: 12,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Yoga Mat Premium',
    price: 39.99,
    description: 'Extra thick non-slip yoga mat with carrying strap',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=600&fit=crop',
    stock: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

export const useAdminStore = create<AdminStore>()(
  persist(
    (set, get) => ({
      products: initialProducts,

      addProduct: (product) => {
        const newProduct: AdminProduct = {
          ...product,
          id: `product-${Date.now()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set((state) => ({
          products: [...state.products, newProduct],
        }))
      },

      updateProduct: (id, updatedProduct) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id
              ? { ...product, ...updatedProduct, updatedAt: new Date().toISOString() }
              : product
          ),
        }))
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((product) => product.id !== id),
        }))
      },

      getProduct: (id) => {
        return get().products.find((product) => product.id === id)
      },

      getLowStockProducts: () => {
        return get().products.filter((product) => product.stock <= 5)
      },

      getTotalRevenue: () => {
        // Mock revenue calculation
        return 0
      },

      getTotalOrders: () => {
        // Mock orders count
        return 0
      },
    }),
    {
      name: 'unicart-admin',
    }
  )
)

