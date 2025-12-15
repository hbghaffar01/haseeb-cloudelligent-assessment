import { memo, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Sun, Moon, Package } from 'lucide-react'
import { Button } from '@/components/common'
import { useThemeStore } from '@/stores'

export const Header = memo(function Header() {
  const { theme, toggleTheme } = useThemeStore()

  const handleToggleTheme = useCallback(() => {
    toggleTheme()
  }, [toggleTheme])

  return (
    <header className="sticky top-0 z-40 card-bg border-b border-default backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg group-hover:shadow-primary-500/30 transition-shadow">
              <Package className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-display font-bold bg-linear-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              ProductHub
            </span>
          </Link>

          <nav className="flex items-center gap-4">
            <Link
              to="/"
              className="text-secondary hover:text-primary transition-colors font-medium"
            >
              Products
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleToggleTheme}
              className="p-2 rounded-full"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
})
