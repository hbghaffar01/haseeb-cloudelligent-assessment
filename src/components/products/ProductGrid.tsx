import { memo, useMemo } from 'react'
import { ProductCard } from './ProductCard'
import { Spinner, EmptyState } from '@/components/common'
import type { Product } from '@/types'

interface ProductGridProps {
  products: Product[]
  isLoading?: boolean
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
}

export const ProductGrid = memo(function ProductGrid({
  products,
  isLoading,
  onEdit,
  onDelete,
}: ProductGridProps) {
  const staggeredProducts = useMemo(() => {
    return products.map((product, index) => ({
      product,
      delay: index * 50,
    }))
  }, [products])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner size="lg" />
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <EmptyState
        title="No products found"
        description="Try adjusting your search or add a new product to get started."
      />
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {staggeredProducts.map(({ product, delay }) => (
        <ProductCard
          key={product.id}
          product={product}
          onEdit={onEdit}
          onDelete={onDelete}
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </div>
  )
})
