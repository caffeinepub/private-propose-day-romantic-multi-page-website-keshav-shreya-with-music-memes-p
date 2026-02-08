import { useState } from 'react';
import { Heart, Send, CheckCircle } from 'lucide-react';
import { useSubmitResponse } from '../hooks/useResponses';

export default function ResponsePage() {
  const [selectedResponse, setSelectedResponse] = useState<string>('');
  const [customMessage, setCustomMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  
  const submitMutation = useSubmitResponse();

  const quickResponses = [
    { emoji: '💕', text: 'Yes! A thousand times yes!' },
    { emoji: '🥰', text: 'I would love to be yours!' },
    { emoji: '💖', text: 'Yes, Keshav! I feel the same way!' },
  ];

  const handleQuickResponse = async (response: string) => {
    setSelectedResponse(response);
    try {
      await submitMutation.mutateAsync(response);
      setSubmitted(true);
    } catch (error) {
      console.error('Failed to submit response:', error);
    }
  };

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMessage.trim()) return;

    try {
      await submitMutation.mutateAsync(customMessage);
      setSubmitted(true);
    } catch (error) {
      console.error('Failed to submit response:', error);
    }
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <div className="max-w-2xl w-full text-center space-y-8 bg-card/80 backdrop-blur-md rounded-3xl p-12 border-2 border-rose-300 dark:border-rose-700 shadow-2xl">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500/20 rounded-full mb-4">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            Thank You! 💕
          </h2>
          
          <p className="text-xl text-muted-foreground leading-relaxed">
            Your response has been received. Thank you for taking the time to share your feelings.
          </p>

          <div className="flex justify-center gap-4 text-5xl animate-bounce">
            <span>💖</span>
            <span>✨</span>
            <span>💖</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-500/20 rounded-full mb-4">
            <Heart className="w-8 h-8 text-rose-500 fill-rose-500 animate-pulse" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            Your Answer
          </h1>
          <p className="text-lg text-muted-foreground">
            Take your time, and share what's in your heart
          </p>
        </div>

        {/* Quick Response Buttons */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-center mb-6">Quick Response</h2>
          <div className="grid gap-4">
            {quickResponses.map((response, index) => (
              <button
                key={index}
                onClick={() => handleQuickResponse(response.text)}
                disabled={submitMutation.isPending}
                className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-2xl p-6 text-lg font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                <span className="text-3xl">{response.emoji}</span>
                <span>{response.text}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-background text-muted-foreground">Or write your own message</span>
          </div>
        </div>

        {/* Custom Message Form */}
        <form onSubmit={handleCustomSubmit} className="space-y-6">
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border shadow-lg">
            <label htmlFor="message" className="block text-lg font-medium mb-3">
              Your Message
            </label>
            <textarea
              id="message"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Share your thoughts and feelings..."
              rows={6}
              className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 resize-none"
              disabled={submitMutation.isPending}
            />
          </div>

          <button
            type="submit"
            disabled={!customMessage.trim() || submitMutation.isPending}
            className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-lg font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {submitMutation.isPending ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Sending...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Your Message
              </>
            )}
          </button>
        </form>

        {submitMutation.isError && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 text-center">
            <p className="text-red-600 dark:text-red-400">
              Something went wrong. Please try again.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
