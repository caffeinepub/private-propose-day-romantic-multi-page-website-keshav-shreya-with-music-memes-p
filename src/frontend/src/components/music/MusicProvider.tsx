import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

interface MusicContextValue {
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
}

const MusicContext = createContext<MusicContextValue | undefined>(undefined);

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within MusicProvider');
  }
  return context;
}

export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    // Create audio element once
    const audio = new Audio('/assets/audio/romantic-theme.mp3');
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    // Load saved preferences
    const savedVolume = localStorage.getItem('music-volume');
    const savedMuted = localStorage.getItem('music-muted');
    const savedPlaying = localStorage.getItem('music-playing');

    if (savedVolume) {
      const vol = parseFloat(savedVolume);
      setVolumeState(vol);
      audio.volume = vol;
    }

    if (savedMuted === 'true') {
      setIsMuted(true);
      audio.muted = true;
    }

    if (savedPlaying === 'true') {
      audio.play().catch(() => {
        // Autoplay might be blocked, user will need to click play
      });
      setIsPlaying(true);
    }

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  const play = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(console.error);
      setIsPlaying(true);
      localStorage.setItem('music-playing', 'true');
    }
  };

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      localStorage.setItem('music-playing', 'false');
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const setVolume = (newVolume: number) => {
    setVolumeState(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
    localStorage.setItem('music-volume', newVolume.toString());
  };

  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    if (audioRef.current) {
      audioRef.current.muted = newMuted;
    }
    localStorage.setItem('music-muted', newMuted.toString());
  };

  return (
    <MusicContext.Provider
      value={{
        isPlaying,
        volume,
        isMuted,
        play,
        pause,
        togglePlay,
        setVolume,
        toggleMute,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}
