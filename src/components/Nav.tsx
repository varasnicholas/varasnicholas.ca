import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { site } from '@/data/site'
import { Logo } from './Logo'
import { toggleTheme, useIsDark } from '@/lib/theme'
import { Button, buttonVariants } from '@/components/ui/button'

const links = [
  ['Ventures', 'ventures'],
  ['Disciplines', 'disciplines'],
  ['Work', 'work'],
  ['Design', 'design'],
  ['Speaking', 'speaking'],
  ['Experience', 'experience'],
] as const

export function Nav() {
  const dark = useIsDark()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26 })

  // Phone menu: closes itself whenever the page or section changes.
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setMenuOpen(false), [location])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" aria-label={`${site.brand} - back to top`} className="flex items-center" onClick={() => window.scrollTo({ top: 0 })}>
          <Logo className="h-8 w-auto" />
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map(([label, id]) => (
            <Link
              key={id}
              to={{ pathname: '/', hash: `#${id}` }}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Sun /> : <Moon />}
          </Button>
          <Link to={{ pathname: '/', hash: '#contact' }} className={buttonVariants()}>
            Get in touch
          </Link>
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="overflow-hidden border-t bg-background md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid grid-cols-2 gap-1 px-4 py-3">
              {links.map(([label, id]) => (
                <Link
                  key={id}
                  to={{ pathname: '/', hash: `#${id}` }}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-3 py-3 text-base font-medium hover:bg-accent"
                >
                  {label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      <motion.div className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gradient-to-r from-primary to-highlight" style={{ scaleX: progress }} />
    </header>
  )
}
