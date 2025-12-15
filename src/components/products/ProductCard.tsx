import { memo, useCallback } from 'react'
import { Edit2, Trash2, Star } from 'lucide-react'
import { Card, Button, Badge } from '@/components/common'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
  style?: React.CSSProperties
}

export const ProductCard = memo(function ProductCard({
  product,
  onEdit,
  onDelete,
  style,
}: ProductCardProps) {
  const handleEdit = useCallback(() => {
    onEdit(product)
  }, [onEdit, product])

  const handleDelete = useCallback(() => {
    onDelete(product)
  }, [onDelete, product])

  const discountedPrice = product.price * (1 - product.discountPercentage / 100)

  return (
    <Card className="animate-fade-in group" style={style}>
      <div className="relative overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110 select-none pointer-events-none"
          loading="lazy"
          draggable={false}
        />
        {product.discountPercentage > 0 && (
          <Badge variant="error" className="absolute top-3 left-3">
            -{Math.round(product.discountPercentage)}%
          </Badge>
        )}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleEdit}
            className="p-2 rounded-full shadow-lg"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={handleDelete}
            className="p-2 rounded-full shadow-lg"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-primary line-clamp-1 flex-1">{product.title}</h3>
          <div className="flex items-center gap-1 text-amber-500 shrink-0">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
          </div>
        </div>
        <p className="text-sm text-secondary line-clamp-2 mb-3">{product.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary-600">
              ${discountedPrice.toFixed(2)}
            </span>
            {product.discountPercentage > 0 && (
              <span className="text-sm text-muted line-through">${product.price.toFixed(2)}</span>
            )}
          </div>
          <Badge variant={product.stock > 10 ? 'success' : product.stock > 0 ? 'warning' : 'error'}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </Badge>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <Badge>{product.category}</Badge>
          {product.brand && <span className="text-xs text-muted">{product.brand}</span>}
        </div>
      </div>
    </Card>
  )
})
