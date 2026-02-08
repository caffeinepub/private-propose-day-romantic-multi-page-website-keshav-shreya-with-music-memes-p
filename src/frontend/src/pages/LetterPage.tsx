import { Link } from '@tanstack/react-router';
import { ArrowRight, Mail } from 'lucide-react';

export default function LetterPage() {
  return (
    <div className="relative min-h-[calc(100vh-8rem)]">
      {/* Letter Background */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/assets/generated/letter-bg.dim_1920x1080.png"
          alt="Letter background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="relative container mx-auto px-4 py-12 max-w-3xl">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-500/20 rounded-full mb-4">
              <Mail className="w-8 h-8 text-rose-500" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              A Letter to You
            </h1>
          </div>

          {/* Letter Content */}
          <div className="bg-card/80 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-border shadow-2xl space-y-6">
            <div className="text-right text-muted-foreground mb-8">
              <p>To my dearest Shreya,</p>
            </div>

            <div className="space-y-6 text-lg leading-relaxed">
              <p>
                I'm writing this letter because some feelings are too important to leave unsaid. You've become such an integral part of my life, and I want you to know exactly how much you mean to me.
              </p>

              <p>
                <strong className="text-rose-600 dark:text-rose-400">Your kindness</strong> touches everyone around you. The way you care for others, the way you listen, the way you make people feel valued—it's one of the many things I admire about you.
              </p>

              <p>
                <strong className="text-rose-600 dark:text-rose-400">Your strength</strong> inspires me every day. You face challenges with grace and determination, and you never lose sight of what matters most.
              </p>

              <p>
                <strong className="text-rose-600 dark:text-rose-400">Your joy</strong> is contagious. Your laughter brightens my darkest days, and your smile is the most beautiful thing I've ever seen.
              </p>

              <p>
                Shreya, I promise to always support you, to celebrate your victories, to comfort you in difficult times, and to be your partner in all of life's adventures. I promise to make you laugh, to listen when you need to talk, and to love you more with each passing day.
              </p>

              <p>
                You deserve someone who sees all the wonderful things that make you who you are. Someone who appreciates your quirks, celebrates your dreams, and stands by your side through everything. I want to be that person for you.
              </p>
            </div>

            <div className="pt-8 text-right space-y-2">
              <p className="text-muted-foreground">Forever yours,</p>
              <p className="text-2xl font-bold text-rose-600 dark:text-rose-400">Keshav</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center pt-8">
            <Link
              to="/memes"
              className="inline-flex items-center gap-2 px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-lg font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              Something Fun
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
