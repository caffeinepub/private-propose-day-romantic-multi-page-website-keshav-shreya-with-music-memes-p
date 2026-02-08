import { Link } from '@tanstack/react-router';
import { ArrowRight, Sparkles } from 'lucide-react';
import StaticImage from '../components/media/StaticImage';

export default function StoryPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-500/20 rounded-full mb-4">
            <Sparkles className="w-8 h-8 text-rose-500" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            Our Story
          </h1>
          <p className="text-lg text-muted-foreground">
            Every love story is beautiful, but ours is my favorite
          </p>
        </div>

        {/* Story Illustration */}
        <div className="relative">
          <StaticImage
            src="/assets/generated/story-illustration-1.dim_1400x900.png"
            alt="Our story illustration"
            className="rounded-2xl shadow-2xl"
          />
        </div>

        {/* Story Chapters */}
        <div className="space-y-12">
          {/* Chapter 1 */}
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-8 border border-border shadow-lg">
            <h2 className="text-2xl font-bold text-rose-600 dark:text-rose-400 mb-4">
              Chapter 1: The Beginning
            </h2>
            <p className="text-lg leading-relaxed text-foreground/90">
              Shreya, from the moment I met you, I knew there was something special about you. Your smile lit up the room, and your laughter became my favorite sound. Every conversation with you felt like discovering a new world, and I found myself wanting to know everything about you.
            </p>
          </div>

          {/* Chapter 2 */}
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-8 border border-border shadow-lg">
            <h2 className="text-2xl font-bold text-rose-600 dark:text-rose-400 mb-4">
              Chapter 2: Growing Together
            </h2>
            <p className="text-lg leading-relaxed text-foreground/90">
              As we spent more time together, I realized that you weren't just someone I enjoyed being around—you were someone I couldn't imagine my life without. Keshav and Shreya, two souls finding comfort, joy, and understanding in each other. Every moment with you has been a treasure.
            </p>
          </div>

          {/* Chapter 3 */}
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-8 border border-border shadow-lg">
            <h2 className="text-2xl font-bold text-rose-600 dark:text-rose-400 mb-4">
              Chapter 3: Realizing Love
            </h2>
            <p className="text-lg leading-relaxed text-foreground/90">
              It wasn't one big moment, but a thousand little ones. The way you understand me without words, how you make ordinary days extraordinary, and how you've become my best friend and so much more. Shreya, you've shown me what it means to truly care for someone, and I've fallen deeply in love with you.
            </p>
          </div>
        </div>

        {/* Cute Stickers */}
        <div className="flex justify-center">
          <StaticImage
            src="/assets/generated/cute-stickers-1.dim_1024x1024.png"
            alt="Love stickers"
            className="w-48 h-48 opacity-80"
          />
        </div>

        {/* Navigation */}
        <div className="flex justify-center pt-8">
          <Link
            to="/letter"
            className="inline-flex items-center gap-2 px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-lg font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105"
          >
            Continue Reading
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
