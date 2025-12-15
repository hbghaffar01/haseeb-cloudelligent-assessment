import { memo, useState, useCallback, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import { Input } from '@/components/common'
import { useDebounce } from '@/hooks'

interface SearchInputProps {
  onSearch: (query: string) => void
  placeholder?: string
}

export const SearchInput = memo(function SearchInput({
  onSearch,
  placeholder = 'Search products...',
}: SearchInputProps) {
  const [value, setValue] = useState('')
  const debouncedValue = useDebounce(value, 400)

  useEffect(() => {
    onSearch(debouncedValue)
  }, [debouncedValue, onSearch])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value)
  }, [])

  const handleClear = useCallback(() => {
    setValue('')
  }, [])

  return (
    <div className="relative">
      <Input
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        leftIcon={<Search className="w-5 h-5" />}
        rightIcon={
          value && (
            <button onClick={handleClear} className="hover:text-primary transition-colors">
              <X className="w-5 h-5" />
            </button>
          )
        }
        className="pl-11"
      />
    </div>
  )
})
