import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { useMusic } from './MusicProvider';

export default function MusicPlayer() {
  const { isPlaying, volume, isMuted, togglePlay, setVolume, toggleMute } = useMusic();

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-card/95 backdrop-blur-sm border border-border rounded-full shadow-lg px-4 py-3 flex items-center gap-3">
      <button
        onClick={togglePlay}
        className="w-10 h-10 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center transition-colors"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
      </button>

      <button
        onClick={toggleMute}
        className="w-8 h-8 rounded-full hover:bg-accent flex items-center justify-center transition-colors"
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>

      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={isMuted ? 0 : volume}
        onChange={(e) => setVolume(parseFloat(e.target.value))}
        className="w-20 h-1 bg-muted rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-rose-500 [&::-webkit-slider-thumb]:cursor-pointer"
        aria-label="Volume"
      />
    </div>
  );
}
