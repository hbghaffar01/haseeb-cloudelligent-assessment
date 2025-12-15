import { memo, useState, useCallback, useEffect, useRef } from 'react'
import { Upload, X } from 'lucide-react'
import { cn } from '@/lib'
import { useImageUpload } from '@/hooks'
import { Button } from './Button'
import { Input } from './Input'

interface ImageUploadProps {
  value?: string
  onChange: (value: string) => void
  error?: string
}

export const ImageUpload = memo(function ImageUpload({ value, onChange, error }: ImageUploadProps) {
  const [mode, setMode] = useState<'url' | 'upload'>('url')
  const prevValueRef = useRef(value)

  const {
    fileName,
    uploadError,
    isBase64,
    fileInputRef,
    allowedExtensions,
    handleFileChange,
    handleRemove,
    triggerFileInput,
    clearError,
    resetState,
  } = useImageUpload({ value, onChange })

  useEffect(() => {
    if (prevValueRef.current && !value) {
      resetState()
    }
    prevValueRef.current = value
  }, [value, resetState])

  const handleUrlChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value)
    },
    [onChange]
  )

  const handleModeChange = useCallback(
    (newMode: 'url' | 'upload') => {
      setMode(newMode)
      clearError()
    },
    [clearError]
  )

  const urlValue = isBase64 ? '' : value || ''

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <label className="block text-sm font-medium text-secondary">Thumbnail</label>
        <div className="flex gap-1 ml-auto">
          <button
            type="button"
            onClick={() => handleModeChange('url')}
            className={cn(
              'px-2 py-1 text-xs rounded-md transition-colors',
              mode === 'url'
                ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300'
                : 'text-muted hover:text-secondary'
            )}
          >
            URL
          </button>
          <button
            type="button"
            onClick={() => handleModeChange('upload')}
            className={cn(
              'px-2 py-1 text-xs rounded-md transition-colors',
              mode === 'upload'
                ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300'
                : 'text-muted hover:text-secondary'
            )}
          >
            Upload
          </button>
        </div>
      </div>

      {mode === 'url' ? (
        <Input
          placeholder="https://example.com/image.jpg"
          value={urlValue}
          onChange={handleUrlChange}
          error={error}
        />
      ) : (
        <div className="space-y-2">
          <input
            ref={fileInputRef}
            type="file"
            accept={allowedExtensions}
            onChange={handleFileChange}
            className="hidden"
          />
          {isBase64 && value ? (
            <div className="relative rounded-lg overflow-hidden border input-border">
              <img
                src={value}
                alt="Preview"
                className="w-full h-32 object-cover"
                draggable={false}
              />
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={handleRemove}
                className="absolute top-2 right-2 p-1.5 rounded-full"
              >
                <X className="w-4 h-4" />
              </Button>
              {fileName && (
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-2 py-1">
                  <p className="text-xs text-white truncate">{fileName}</p>
                </div>
              )}
            </div>
          ) : (
            <>
              <Button
                type="button"
                variant="secondary"
                onClick={triggerFileInput}
                className="w-full justify-center"
              >
                <Upload className="w-4 h-4" />
                Choose Image
              </Button>
              <p className="text-xs text-muted text-center">PNG, JPG, JPEG, WebP, AVIF • Max 5MB</p>
            </>
          )}
          {uploadError && <p className="text-sm text-error-500 text-center">{uploadError}</p>}
        </div>
      )}
    </div>
  )
})
