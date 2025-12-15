import { useState, useCallback, useMemo } from 'react'
import { Plus, Package } from 'lucide-react'
import { Layout } from '@/components/layout'
import { Button, ConfirmDialog } from '@/components/common'
import { ProductGrid, ProductForm, SearchInput } from '@/components/products'
import { useProductModalStore } from '@/stores'
import {
  useProducts,
  useSearchProducts,
  useCreateProduct,
  useUpdateProduct,
  useDeleteProduct,
} from '@/hooks'
import type { CreateProductPayload } from '@/types'

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const {
    isFormOpen,
    editingProduct,
    deletingProduct,
    openCreateForm,
    openEditForm,
    openDeleteConfirm,
    closeForm,
    closeDeleteConfirm,
  } = useProductModalStore()

  const { data: allProducts, isLoading: isLoadingAll } = useProducts(30, 0)
  const { data: searchResults, isLoading: isSearching } = useSearchProducts(searchQuery)

  const createMutation = useCreateProduct()
  const updateMutation = useUpdateProduct()
  const deleteMutation = useDeleteProduct()

  const products = useMemo(() => {
    if (searchQuery && searchResults) {
      return searchResults.products
    }
    return allProducts?.products || []
  }, [searchQuery, searchResults, allProducts])

  const isLoading = searchQuery ? isSearching : isLoadingAll

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query)
  }, [])

  const handleSubmitForm = useCallback(
    async (data: CreateProductPayload) => {
      if (editingProduct) {
        await updateMutation.mutateAsync({ id: editingProduct.id, data })
      } else {
        await createMutation.mutateAsync(data)
      }
      closeForm()
    },
    [editingProduct, updateMutation, createMutation, closeForm]
  )

  const handleConfirmDelete = useCallback(async () => {
    if (deletingProduct) {
      await deleteMutation.mutateAsync(deletingProduct.id)
      closeDeleteConfirm()
    }
  }, [deletingProduct, deleteMutation, closeDeleteConfirm])

  return (
    <Layout>
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-primary flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              Products
            </h1>
            <p className="text-secondary mt-1">Manage your product inventory with ease</p>
          </div>
          <Button onClick={openCreateForm} size="lg">
            <Plus className="w-5 h-5" />
            Add Product
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="w-full sm:w-80">
            <SearchInput onSearch={handleSearch} />
          </div>
          {allProducts && (
            <p className="text-sm text-muted">
              {searchQuery
                ? `Found ${products.length} result${products.length !== 1 ? 's' : ''}`
                : `Showing ${products.length} of ${allProducts.total} products`}
            </p>
          )}
        </div>
      </div>

      <ProductGrid
        products={products}
        isLoading={isLoading}
        onEdit={openEditForm}
        onDelete={openDeleteConfirm}
      />

      <ProductForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSubmit={handleSubmitForm}
        product={editingProduct}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      <ConfirmDialog
        isOpen={!!deletingProduct}
        onClose={closeDeleteConfirm}
        onConfirm={handleConfirmDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${deletingProduct?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        isLoading={deleteMutation.isPending}
        variant="danger"
      />
    </Layout>
  )
}
