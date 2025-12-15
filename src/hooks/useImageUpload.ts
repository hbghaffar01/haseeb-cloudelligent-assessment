import { useState, useCallback, useRef } from 'react'

const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/avif']
const ALLOWED_EXTENSIONS = '.png, .jpg, .jpeg, .webp, .avif'
const MAX_FILE_SIZE = 5 * 1024 * 1024

export interface UseImageUploadOptions {
  value?: string
  onChange: (value: string) => void
}

export interface UseImageUploadReturn {
  fileName: string
  uploadError: string
  isBase64: boolean
  fileInputRef: React.RefObject<HTMLInputElement | null>
  allowedExtensions: string
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleRemove: () => void
  triggerFileInput: () => void
  clearError: () => void
  resetState: () => void
}

export function useImageUpload({ value, onChange }: UseImageUploadOptions): UseImageUploadReturn {
  const [fileName, setFileName] = useState('')
  const [uploadError, setUploadError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const isBase64 = value?.startsWith('data:') ?? false

  const resetState = useCallback(() => {
    setFileName('')
    setUploadError('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }, [])

  const clearError = useCallback(() => {
    setUploadError('')
  }, [])

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      setUploadError('')

      if (!file) return

      if (!ALLOWED_TYPES.includes(file.type)) {
        setUploadError(`Invalid file type. Allowed: ${ALLOWED_EXTENSIONS}`)
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
        return
      }

      if (file.size > MAX_FILE_SIZE) {
        setUploadError(`File size exceeds 5MB limit (${(file.size / 1024 / 1024).toFixed(2)}MB)`)
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        const base64 = reader.result as string
        setFileName(file.name)
        onChange(base64)
      }
      reader.readAsDataURL(file)
    },
    [onChange]
  )

  const handleRemove = useCallback(() => {
    setFileName('')
    setUploadError('')
    onChange('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }, [onChange])

  const triggerFileInput = useCallback(() => {
    setUploadError('')
    fileInputRef.current?.click()
  }, [])

  return {
    fileName,
    uploadError,
    isBase64,
    fileInputRef,
    allowedExtensions: ALLOWED_EXTENSIONS,
    handleFileChange,
    handleRemove,
    triggerFileInput,
    clearError,
    resetState,
  }
}
