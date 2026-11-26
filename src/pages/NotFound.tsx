import { Link } from 'react-router-dom'
import { buttonVariants } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="bg-grid grid min-h-svh place-items-center px-4 text-center">
      <div>
        <p className="text-sm font-semibold tracking-[0.16em] text-highlight uppercase">Error 404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tighter sm:text-8xl">Part not found.</h1>
        <p className="mt-4 text-muted-foreground">This page isn&rsquo;t in the assembly.</p>
        <Link to="/" className={buttonVariants({ size: 'lg', className: 'mt-8' })}>
          Back home
        </Link>
      </div>
    </main>
  )
}
