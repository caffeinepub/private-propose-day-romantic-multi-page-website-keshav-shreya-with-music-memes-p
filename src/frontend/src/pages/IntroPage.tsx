import { Link } from '@tanstack/react-router';
import { Heart, ArrowRight } from 'lucide-react';
import StaticImage from '../components/media/StaticImage';

export default function IntroPage() {
  return (
    <div className="relative min-h-[calc(100vh-8rem)]">
      {/* Hero Background */}
      <div className="absolute inset-0 overflow-hidden">
        <StaticImage
          src="/assets/generated/propose-hero-bg.dim_1920x1080.png"
          alt="Romantic background"
          className="w-full h-full opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background"></div>
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] text-center">
        <div className="max-w-3xl space-y-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-rose-500/20 rounded-full mb-4">
            <Heart className="w-10 h-10 text-rose-500 fill-rose-500 animate-pulse" />
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 bg-clip-text text-transparent leading-tight">
            A Special Day
          </h1>

          <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            On this Propose Day, I have something important to share with you, Shreya.
          </p>

          <div className="pt-8">
            <Link
              to="/story"
              className="inline-flex items-center gap-2 px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-lg font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              Begin Our Journey
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <p className="text-sm text-muted-foreground pt-8">
            With all my love,
            <br />
            <span className="font-semibold text-rose-600 dark:text-rose-400">Keshav</span>
          </p>
        </div>
      </div>
    </div>
  );
}
