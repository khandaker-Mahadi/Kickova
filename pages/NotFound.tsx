import { Link } from 'react-router-dom'
import { PageTransition } from '@/components/layout/PageTransition'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-8xl md:text-9xl font-heading font-black text-gradient mb-4">404</h1>
          <p className="text-xl text-white/50 mb-2">Page Not Found</p>
          <p className="text-sm text-white/30 mb-8">This page doesn't exist or has been moved.</p>
          <Link to="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    </PageTransition>
  )
}
