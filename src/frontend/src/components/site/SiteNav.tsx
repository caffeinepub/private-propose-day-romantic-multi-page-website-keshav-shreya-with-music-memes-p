import { Link, useRouterState } from '@tanstack/react-router';
import { Heart } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/story', label: 'Our Story' },
  { path: '/letter', label: 'A Letter' },
  { path: '/memes', label: 'Just for You' },
  { path: '/proposal', label: 'The Question' },
  { path: '/response', label: 'Your Answer' },
];

export default function SiteNav() {
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-xl font-semibold text-rose-600 dark:text-rose-400">
            <Heart className="w-6 h-6 fill-rose-500" />
            <span className="hidden sm:inline">Keshav & Shreya</span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2 flex-wrap justify-end">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-all ${
                  currentPath === link.path
                    ? 'bg-rose-500 text-white shadow-md'
                    : 'text-foreground/70 hover:text-foreground hover:bg-accent'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
