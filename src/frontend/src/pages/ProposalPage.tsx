import { Link } from '@tanstack/react-router';
import { ArrowRight, Heart } from 'lucide-react';

export default function ProposalPage() {
  return (
    <div className="relative min-h-[calc(100vh-8rem)]">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-100 via-pink-100 to-amber-100 dark:from-rose-950 dark:via-pink-950 dark:to-amber-950 opacity-50"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,182,193,0.3),transparent_50%)]"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <div className="max-w-3xl w-full space-y-12">
          {/* Header */}
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-rose-500/20 rounded-full mb-4 animate-pulse">
              <Heart className="w-10 h-10 text-rose-500 fill-rose-500" />
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 bg-clip-text text-transparent leading-tight">
              Will You Be Mine?
            </h1>
          </div>

          {/* Proposal Message */}
          <div className="bg-card/80 backdrop-blur-md rounded-3xl p-8 sm:p-12 border-2 border-rose-300 dark:border-rose-700 shadow-2xl space-y-6">
            <div className="space-y-6 text-lg sm:text-xl leading-relaxed text-center">
              <p className="text-2xl sm:text-3xl font-bold text-rose-600 dark:text-rose-400">
                Dearest Shreya,
              </p>

              <p>
                On this special Propose Day, I want to ask you the most important question of my life.
              </p>

              <p>
                You've brought so much joy, laughter, and love into my world. Every day with you feels like a gift, and I can't imagine my future without you in it.
              </p>

              <p className="text-xl sm:text-2xl font-semibold text-rose-600 dark:text-rose-400">
                Shreya, will you be my girlfriend?
              </p>

              <p>
                Will you let me be the one who makes you smile every day? Will you let me hold your hand through all of life's adventures? Will you give me the honor of being your partner, your best friend, and the person who loves you more than anything?
              </p>

              <p className="text-lg italic text-muted-foreground">
                I promise to cherish you, support you, make you laugh, and love you with all my heart.
              </p>
            </div>

            <div className="pt-8 flex justify-center gap-4 text-4xl">
              <span className="animate-bounce" style={{ animationDelay: '0s' }}>💕</span>
              <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>💖</span>
              <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>💗</span>
              <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>💖</span>
              <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>💕</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center pt-8">
            <Link
              to="/response"
              className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-full text-xl font-bold transition-all shadow-2xl hover:shadow-3xl hover:scale-105 animate-pulse"
            >
              Share Your Answer
              <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
