import type { Product, CreateProductPayload } from '@/types'

const STORAGE_KEYS = {
  CREATED_PRODUCTS: 'producthub_created_products',
  UPDATED_PRODUCTS: 'producthub_updated_products',
  DELETED_IDS: 'producthub_deleted_ids',
  NEXT_ID: 'producthub_next_id',
}

const getItem = <T>(key: string, fallback: T): T => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : fallback
  } catch {
    return fallback
  }
}

const setItem = <T>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value))
}

export const productStorage = {
  getCreatedProducts: (): Product[] => {
    return getItem<Product[]>(STORAGE_KEYS.CREATED_PRODUCTS, [])
  },

  addCreatedProduct: (payload: CreateProductPayload): Product => {
    const products = productStorage.getCreatedProducts()
    const nextId = getItem<number>(STORAGE_KEYS.NEXT_ID, 1000)
    const newProduct: Product = {
      ...payload,
      id: nextId,
      rating: payload.rating ?? 0,
      discountPercentage: payload.discountPercentage ?? 0,
      thumbnail: payload.thumbnail ?? 'https://placehold.co/400x400/2563eb/white?text=Product',
      images: [],
    }
    setItem(STORAGE_KEYS.CREATED_PRODUCTS, [newProduct, ...products])
    setItem(STORAGE_KEYS.NEXT_ID, nextId + 1)
    return newProduct
  },

  getUpdatedProducts: (): Record<number, Partial<Product>> => {
    return getItem<Record<number, Partial<Product>>>(STORAGE_KEYS.UPDATED_PRODUCTS, {})
  },

  updateProduct: (id: number, data: Partial<Product>): void => {
    const updates = productStorage.getUpdatedProducts()
    updates[id] = { ...updates[id], ...data }
    setItem(STORAGE_KEYS.UPDATED_PRODUCTS, updates)

    const created = productStorage.getCreatedProducts()
    const createdIndex = created.findIndex((p) => p.id === id)
    if (createdIndex !== -1) {
      created[createdIndex] = { ...created[createdIndex], ...data }
      setItem(STORAGE_KEYS.CREATED_PRODUCTS, created)
    }
  },

  getDeletedIds: (): number[] => {
    return getItem<number[]>(STORAGE_KEYS.DELETED_IDS, [])
  },

  addDeletedId: (id: number): void => {
    const ids = productStorage.getDeletedIds()
    if (!ids.includes(id)) {
      setItem(STORAGE_KEYS.DELETED_IDS, [...ids, id])
    }
    const created = productStorage.getCreatedProducts()
    const filtered = created.filter((p) => p.id !== id)
    setItem(STORAGE_KEYS.CREATED_PRODUCTS, filtered)
  },

  applyToProducts: (apiProducts: Product[]): Product[] => {
    const deletedIds = productStorage.getDeletedIds()
    const updates = productStorage.getUpdatedProducts()
    const created = productStorage.getCreatedProducts()

    const filteredApi = apiProducts
      .filter((p) => !deletedIds.includes(p.id))
      .map((p) => (updates[p.id] ? { ...p, ...updates[p.id] } : p))

    return [...created, ...filteredApi]
  },
}
