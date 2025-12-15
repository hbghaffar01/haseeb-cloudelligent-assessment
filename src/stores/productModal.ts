import { create } from 'zustand'
import type { Product } from '@/types'

interface ProductModalState {
  isFormOpen: boolean
  editingProduct: Product | null
  deletingProduct: Product | null
  openCreateForm: () => void
  openEditForm: (product: Product) => void
  openDeleteConfirm: (product: Product) => void
  closeForm: () => void
  closeDeleteConfirm: () => void
}

export const useProductModalStore = create<ProductModalState>((set) => ({
  isFormOpen: false,
  editingProduct: null,
  deletingProduct: null,
  openCreateForm: () => set({ isFormOpen: true, editingProduct: null }),
  openEditForm: (product) => set({ isFormOpen: true, editingProduct: product }),
  openDeleteConfirm: (product) => set({ deletingProduct: product }),
  closeForm: () => set({ isFormOpen: false, editingProduct: null }),
  closeDeleteConfirm: () => set({ deletingProduct: null }),
}))
