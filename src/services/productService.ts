import { api } from '@/lib'
import type { Product, ProductsResponse, CreateProductPayload, UpdateProductPayload } from '@/types'

export const productService = {
  getAll: (limit = 30, skip = 0) => api.get<ProductsResponse>('/products', { limit, skip }),
  search: (query: string, limit = 30) =>
    api.get<ProductsResponse>('/products/search', { q: query, limit }),
  create: (data: CreateProductPayload) => api.post<Product>('/products/add', data),
  update: (id: number, data: UpdateProductPayload) => api.put<Product>(`/products/${id}`, data),
  delete: (id: number) => api.delete<Product>(`/products/${id}`),
}
