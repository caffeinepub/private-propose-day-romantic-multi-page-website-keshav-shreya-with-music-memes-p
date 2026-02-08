import { Link } from '@tanstack/react-router';
import { ArrowRight, Smile } from 'lucide-react';

export default function MemesPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-500/20 rounded-full mb-4">
            <Smile className="w-8 h-8 text-rose-500" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            Just for You
          </h1>
          <p className="text-lg text-muted-foreground">
            Because you deserve all the smiles and giggles
          </p>
        </div>

        {/* Main Message Card */}
        <div className="relative">
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <img
              src="/assets/generated/meme-card-bg.dim_1200x800.png"
              alt="Meme background"
              className="w-full h-full object-cover opacity-30"
            />
          </div>
          
          <div className="relative bg-gradient-to-br from-rose-100 via-pink-100 to-amber-100 dark:from-rose-950/50 dark:via-pink-950/50 dark:to-amber-950/50 rounded-3xl p-12 sm:p-16 border-4 border-rose-300 dark:border-rose-700 shadow-2xl text-center">
            <div className="space-y-6">
              <div className="text-6xl sm:text-7xl md:text-8xl animate-bounce">
                💕
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-rose-600 dark:text-rose-400">
                I love you and your tummy and youuuuu👉🏻👈🏻😝
              </h2>
              
              <div className="flex justify-center gap-4 text-4xl sm:text-5xl animate-pulse">
                <span>✨</span>
                <span>💖</span>
                <span>🥰</span>
                <span>💖</span>
                <span>✨</span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Fun Section */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border shadow-lg text-center">
            <div className="text-4xl mb-3">🌟</div>
            <p className="text-lg font-medium">You're amazing just the way you are</p>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border shadow-lg text-center">
            <div className="text-4xl mb-3">🎉</div>
            <p className="text-lg font-medium">Every moment with you is special</p>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border shadow-lg text-center">
            <div className="text-4xl mb-3">💫</div>
            <p className="text-lg font-medium">You make my world brighter</p>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border shadow-lg text-center">
            <div className="text-4xl mb-3">🌈</div>
            <p className="text-lg font-medium">Together we're unstoppable</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center pt-8">
          <Link
            to="/proposal"
            className="inline-flex items-center gap-2 px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-lg font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105"
          >
            The Big Question
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
