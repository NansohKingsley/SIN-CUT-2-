import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const TRACK_URL = '/assets/whip-and-bone.mp3';

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const userPausedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(TRACK_URL);
    audio.loop = true;
    audio.volume = 0.34;
    audio.preload = 'none';
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    let gestureHandler: (() => void) | null = null;
    const removeGestureListeners = () => {
      if (!gestureHandler) return;
      window.removeEventListener('pointerdown', gestureHandler);
      window.removeEventListener('keydown', gestureHandler);
      gestureHandler = null;
    };

    // Attempt immediate playback; browsers that block autoplay will start on first user gesture
    audio.play().catch(() => {
      gestureHandler = () => {
        removeGestureListeners();
        if (userPausedRef.current || !audioRef.current) return;
        audioRef.current.play().catch(() => {
          // Ignore if still blocked
        });
      };
      window.addEventListener('pointerdown', gestureHandler, { once: true });
      window.addEventListener('keydown', gestureHandler, { once: true });
    });

    return () => {
      removeGestureListeners();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      userPausedRef.current = false;
      audio.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      audio.pause();
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <div
      aria-label="Background music player"
      className="fixed right-3 top-[4.45rem] z-[35] flex items-center gap-1 rounded-full border border-[#C98E1F]/40 bg-[#14110C]/92 p-1 pr-1.5 text-[#F6F2EA] shadow-[0_12px_30px_-8px_rgba(0,0,0,0.85)] md:bottom-6 md:right-6 md:top-auto md:pr-2"
    >
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#C98E1F] text-[#120F09] transition-colors hover:bg-[#DFA330]"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5 translate-x-[0.5px] fill-current" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={togglePlay}
        className="flex cursor-pointer items-center gap-2 px-1.5 text-left"
      >
        <div className="flex h-3 items-end gap-[2px]" aria-hidden="true">
          <span
            className={`w-[2px] rounded-full bg-[#DFA330] transition-all ${
              isPlaying && !isMuted ? 'h-3 eq-bar-1' : 'h-1'
            }`}
          />
          <span
            className={`w-[2px] rounded-full bg-[#DFA330] transition-all ${
              isPlaying && !isMuted ? 'h-2.5 eq-bar-2' : 'h-1.5'
            }`}
          />
          <span
            className={`w-[2px] rounded-full bg-[#DFA330] transition-all ${
              isPlaying && !isMuted ? 'h-3 eq-bar-3' : 'h-1'
            }`}
          />
        </div>
        <span className="hidden text-[11px] font-semibold tracking-wide text-[#F6F2EA] whitespace-nowrap sm:inline">
          Whip &amp; Bone
        </span>
      </button>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#F6F2EA]/72 transition-colors hover:bg-[#F6F2EA]/10 hover:text-[#DFA330]"
      >
        {isMuted ? (
          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
