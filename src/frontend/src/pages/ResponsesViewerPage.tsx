import { useListResponses, useCountResponses } from '../hooks/useResponses';
import { Heart, MessageCircle, User } from 'lucide-react';

export default function ResponsesViewerPage() {
  const { data: responses, isLoading, error } = useListResponses();
  const { data: count } = useCountResponses();

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading responses...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-2">
            Error
          </h2>
          <p className="text-red-600 dark:text-red-400">
            Failed to load responses. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-500/20 rounded-full mb-4">
            <MessageCircle className="w-8 h-8 text-rose-500" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            Responses
          </h1>
          <p className="text-lg text-muted-foreground">
            {count !== undefined ? `${count.toString()} ${Number(count) === 1 ? 'response' : 'responses'} received` : 'Loading...'}
          </p>
        </div>

        {/* Responses List */}
        {responses && responses.length > 0 ? (
          <div className="space-y-6">
            {responses.map(([principal, response], index) => (
              <div
                key={index}
                className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 border border-border shadow-lg space-y-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rose-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
                  </div>
                  <div className="flex-1 space-y-3">
                    <p className="text-lg leading-relaxed">{response.message}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span className="font-mono text-xs truncate max-w-[200px]">
                          {principal.toString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-card/50 backdrop-blur-sm rounded-2xl border border-border">
            <MessageCircle className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
            <p className="text-lg text-muted-foreground">No responses yet</p>
            <p className="text-sm text-muted-foreground mt-2">
              Responses will appear here once Shreya shares her answer
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
