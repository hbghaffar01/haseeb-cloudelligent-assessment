import { memo, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Modal, Button, Input, TextArea, ImageUpload } from '@/components/common'
import { PRODUCT_FORM_DEFAULTS } from '@/lib'
import type { Product, CreateProductPayload } from '@/types'

const productSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .min(2, 'Title must be at least 2 characters')
    .max(100, 'Title is too long'),
  description: z
    .string()
    .min(1, 'Description is required')
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description is too long'),
  price: z.coerce
    .number({ invalid_type_error: 'Price is required' })
    .min(1, 'Price must be at least $1'),
  stock: z.coerce
    .number({ invalid_type_error: 'Stock is required' })
    .int('Stock must be a whole number')
    .min(1, 'Stock must be at least 1'),
  brand: z.string().min(1, 'Brand is required').min(2, 'Brand must be at least 2 characters'),
  category: z
    .string()
    .min(1, 'Category is required')
    .min(2, 'Category must be at least 2 characters'),
  discountPercentage: z
    .union([z.string(), z.number()])
    .transform((val) => (val === '' ? 0 : Number(val)))
    .pipe(z.number().min(0, 'Discount cannot be negative').max(100, 'Discount cannot exceed 100%'))
    .optional(),
  thumbnail: z.string().optional(),
})

type ProductFormData = z.infer<typeof productSchema>

interface ProductFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CreateProductPayload) => void
  product?: Product | null
  isLoading?: boolean
}

const getFormValues = (product: Product | null | undefined) => {
  if (!product) return { ...PRODUCT_FORM_DEFAULTS }
  return {
    title: product.title,
    description: product.description,
    price: product.price,
    stock: product.stock,
    brand: product.brand,
    category: product.category,
    discountPercentage: product.discountPercentage,
    thumbnail: product.thumbnail,
  }
}

export const ProductForm = memo(function ProductForm({
  isOpen,
  onClose,
  onSubmit,
  product,
  isLoading,
}: ProductFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    setFocus,
    formState: { errors, isValid },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: PRODUCT_FORM_DEFAULTS,
    mode: 'onChange',
  })

  useEffect(() => {
    if (isOpen) {
      reset(getFormValues(product))
      setTimeout(() => setFocus('title'), 100)
    }
  }, [product, reset, isOpen, setFocus])

  useEffect(() => {
    if (!isOpen) {
      reset(PRODUCT_FORM_DEFAULTS)
    }
  }, [isOpen, reset])

  const handleFormSubmit = (data: ProductFormData) => {
    onSubmit({
      ...data,
      thumbnail: data.thumbnail || undefined,
      discountPercentage: data.discountPercentage || 0,
    })
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={product ? 'Edit Product' : 'Add New Product'}
      size="lg"
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-3 sm:space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <Input
            label="Title"
            placeholder="Product name"
            error={errors.title?.message}
            {...register('title')}
          />
          <Input
            label="Brand"
            placeholder="Brand name"
            error={errors.brand?.message}
            {...register('brand')}
          />
        </div>

        <TextArea
          label="Description"
          placeholder="Enter at least 10 characters"
          rows={3}
          error={errors.description?.message}
          {...register('description')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <Input
            label="Price ($)"
            type="number"
            step="0.01"
            min="1"
            placeholder="0"
            error={errors.price?.message}
            {...register('price')}
          />
          <Input
            label="Stock"
            type="number"
            min="1"
            placeholder="0"
            error={errors.stock?.message}
            {...register('stock')}
          />
          <Input
            label="Discount (%)"
            type="number"
            step="0.1"
            min="0"
            max="100"
            placeholder="0"
            error={errors.discountPercentage?.message}
            {...register('discountPercentage')}
          />
        </div>

        <Input
          label="Category"
          placeholder="e.g., electronics, clothing"
          error={errors.category?.message}
          {...register('category')}
        />

        <Controller
          name="thumbnail"
          control={control}
          render={({ field }) => (
            <ImageUpload
              value={field.value}
              onChange={field.onChange}
              error={errors.thumbnail?.message}
            />
          )}
        />

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 pt-4 mt-2">
          <Button variant="secondary" type="button" onClick={onClose} className="w-full sm:w-auto">
            Cancel
          </Button>
          <Button
            type="submit"
            isLoading={isLoading}
            disabled={!isValid}
            className="w-full sm:w-auto"
          >
            {product ? 'Save Changes' : 'Add Product'}
          </Button>
        </div>
      </form>
    </Modal>
  )
})
