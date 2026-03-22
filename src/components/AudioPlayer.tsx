import { useState, useEffect, useRef } from 'react';
import { Music, Music2 } from 'lucide-react';

export function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Check local storage for preference
    const savedPreference = localStorage.getItem('romantic-music-pref');
    if (savedPreference === 'played') {
      setIsPlaying(true);
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Autoplay prevented:', e));
        localStorage.setItem('romantic-music-pref', 'played');
      } else {
        audioRef.current.pause();
        localStorage.setItem('romantic-music-pref', 'paused');
      }
    }
  }, [isPlaying]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="bg-white/30 hover:bg-white/50 backdrop-blur-md transition-all duration-300 p-3 rounded-full shadow-lg border border-white/20 text-pink-500 hover:text-pink-600 focus:outline-none"
        aria-label="Toggle background music"
      >
        {isPlaying ? <Music size={24} /> : <Music2 size={24} className="opacity-60" />}
      </button>

      {/* Optional: Add a romantic royalty-free MP3 link here. For now, we leave it empty or you can provide one. */}
      {/* <audio ref={audioRef} src="/music/romantic-piano.mp3" loop /> */}
    </div>
  );
}
