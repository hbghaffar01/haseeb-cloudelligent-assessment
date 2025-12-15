import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { productService } from '@/services'
import { productStorage } from '@/lib'
import type { CreateProductPayload, UpdateProductPayload, ProductsResponse, Product } from '@/types'

export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (filters: Record<string, unknown>) => [...productKeys.lists(), filters] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: number) => [...productKeys.details(), id] as const,
  search: (query: string) => [...productKeys.all, 'search', query] as const,
}

export function useProducts(limit = 30, skip = 0) {
  return useQuery({
    queryKey: productKeys.list({ limit, skip }),
    queryFn: async () => {
      const response = await productService.getAll(limit, skip)
      const mergedProducts = productStorage.applyToProducts(response.products)
      return {
        ...response,
        products: mergedProducts,
        total: mergedProducts.length,
      }
    },
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
  })
}

export function useSearchProducts(query: string, limit = 30) {
  return useQuery({
    queryKey: productKeys.search(query),
    queryFn: async () => {
      const response = await productService.search(query, limit)
      const created = productStorage.getCreatedProducts()
      const matchingCreated = created.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      )
      const mergedProducts = productStorage.applyToProducts(response.products)
      const allProducts = [
        ...matchingCreated.filter((c) => !mergedProducts.some((m) => m.id === c.id)),
        ...mergedProducts,
      ]
      return {
        ...response,
        products: allProducts,
        total: allProducts.length,
      }
    },
    enabled: query.length > 0,
    staleTime: 1000 * 60 * 2,
  })
}

export function useCreateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateProductPayload): Promise<Product> => {
      await productService.create(data)
      const newProduct = productStorage.addCreatedProduct(data)
      return newProduct
    },
    onSuccess: (newProduct) => {
      queryClient.setQueriesData<ProductsResponse>({ queryKey: productKeys.lists() }, (old) => {
        if (!old) return old
        return {
          ...old,
          products: [newProduct, ...old.products],
          total: old.total + 1,
        }
      })
    },
  })
}

export function useUpdateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: number
      data: UpdateProductPayload
    }): Promise<Product> => {
      await productService.update(id, data)
      productStorage.updateProduct(id, data)
      const existingProduct = queryClient.getQueryData<Product>(productKeys.detail(id))
      return { ...existingProduct, ...data } as Product
    },
    onSuccess: (updatedProduct, { id }) => {
      queryClient.setQueryData(productKeys.detail(id), updatedProduct)
      queryClient.setQueriesData<ProductsResponse>({ queryKey: productKeys.lists() }, (old) => {
        if (!old) return old
        return {
          ...old,
          products: old.products.map((p) => (p.id === id ? { ...p, ...updatedProduct } : p)),
        }
      })
    },
  })
}

export function useDeleteProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: number) => {
      await productService.delete(id)
      productStorage.addDeletedId(id)
      return id
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: productKeys.lists() })
      const previousData = queryClient.getQueriesData<ProductsResponse>({
        queryKey: productKeys.lists(),
      })
      queryClient.setQueriesData<ProductsResponse>({ queryKey: productKeys.lists() }, (old) => {
        if (!old) return old
        return {
          ...old,
          products: old.products.filter((p) => p.id !== id),
          total: old.total - 1,
        }
      })
      return { previousData }
    },
    onError: (_, __, context) => {
      if (context?.previousData) {
        context.previousData.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data)
        })
      }
    },
  })
}
