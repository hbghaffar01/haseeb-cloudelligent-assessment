import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/common'
import { Layout } from '@/components/layout'

export default function NotFoundPage() {
  return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="relative mb-8">
            <h1 className="text-[150px] font-bold text-primary-100 dark:text-primary-900/50 leading-none">
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-2xl font-semibold text-primary">Page Not Found</p>
            </div>
          </div>
          <p className="text-secondary max-w-md mx-auto mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex justify-center gap-4">
            <Button variant="secondary" onClick={() => window.history.back()}>
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </Button>
            <Link to="/">
              <Button>
                <Home className="w-4 h-4" />
                Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  )
}
