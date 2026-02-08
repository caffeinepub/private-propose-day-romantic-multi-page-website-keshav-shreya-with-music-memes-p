import { Outlet } from '@tanstack/react-router';
import SiteNav from './SiteNav';
import MusicPlayer from '../music/MusicPlayer';
import { SiCaffeine } from 'react-icons/si';
import { Heart } from 'lucide-react';

export default function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 dark:from-gray-900 dark:via-rose-950 dark:to-gray-900">
      <SiteNav />
      
      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="py-6 px-4 text-center text-sm text-muted-foreground border-t border-border/50 bg-background/30 backdrop-blur-sm">
        <p className="flex items-center justify-center gap-2 flex-wrap">
          © 2026. Built with <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" /> using{' '}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors font-medium"
          >
            <SiCaffeine className="w-4 h-4" />
            caffeine.ai
          </a>
        </p>
      </footer>

      <MusicPlayer />
    </div>
  );
}
