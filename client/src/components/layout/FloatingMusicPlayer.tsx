import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Repeat, Shuffle, Disc3, Music2, Minimize2 } from 'lucide-react';
import { useAudioStore } from '@/store/audioStore';

// In a real app, these would come from the backend or the portfolio config
const MOCK_PLAYLIST = [
  { id: '1', title: 'Lofi Study Chill', artist: 'Ambient AI', duration: 184, cover: 'https://images.unsplash.com/photo-1614113489855-66422ad300a4?w=200&h=200&fit=crop' },
  { id: '2', title: 'Deep Focus Space', artist: 'Stellar Sounds', duration: 245, cover: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=200&h=200&fit=crop' }
];

export function FloatingMusicPlayer() {
  const { isMusicEnabled, volume, isPlaying, setVolume, togglePlay } = useAudioStore();
  const [isExpanded, setIsExpanded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const prevVolume = useRef(volume);

  const track = MOCK_PLAYLIST[currentTrackIndex];

  // Simulate progress
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying && isMusicEnabled) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= track.duration) {
            setCurrentTrackIndex((i) => (i + 1) % MOCK_PLAYLIST.length);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isMusicEnabled, track.duration]);

  if (!isMusicEnabled) return null;

  const handleMute = () => {
    if (isMuted) {
      setVolume(prevVolume.current);
      setIsMuted(false);
    } else {
      prevVolume.current = volume;
      setVolume(0);
      setIsMuted(true);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed bottom-6 left-6 z-[100] flex items-end">
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          <motion.div
            key="mini"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex items-center gap-3 bg-background/80 backdrop-blur-xl border border-border/50 p-2 rounded-full shadow-2xl hover:bg-card transition-colors cursor-pointer"
            onClick={() => setIsExpanded(true)}
          >
            <div className={`w-10 h-10 rounded-full overflow-hidden ${isPlaying ? 'animate-spin-slow' : ''}`} style={{ animationDuration: '8s' }}>
              <img src={track.cover} alt="Cover" className="w-full h-full object-cover" />
            </div>
            <div className="hidden sm:block max-w-[120px]">
              <p className="text-xs font-bold truncate">{track.title}</p>
              <p className="text-[10px] text-muted-foreground truncate">{track.artist}</p>
            </div>
            {/* Equalizer Animation */}
            {isPlaying && (
              <div className="flex items-end gap-0.5 h-4 mx-2">
                <motion.div animate={{ height: ['4px', '14px', '4px'] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 bg-indigo-500 rounded-t" />
                <motion.div animate={{ height: ['8px', '4px', '12px', '8px'] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-1 bg-fuchsia-500 rounded-t" />
                <motion.div animate={{ height: ['12px', '6px', '14px', '6px'] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1 bg-emerald-500 rounded-t" />
              </div>
            )}
            <button 
              onClick={(e) => { e.stopPropagation(); togglePlay(); }}
              className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center mr-1"
            >
              {isPlaying ? <Pause className="size-4" /> : <Play className="size-4 ml-0.5" />}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-72 bg-background/90 backdrop-blur-2xl border border-border/60 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-border/30 flex justify-between items-center bg-card/20">
              <span className="text-xs font-semibold flex items-center gap-2"><Music2 className="size-3 text-indigo-400" /> Now Playing</span>
              <button onClick={() => setIsExpanded(false)} className="text-muted-foreground hover:text-foreground">
                <Minimize2 className="size-4" />
              </button>
            </div>
            
            <div className="p-5 flex flex-col items-center">
              {/* Album Art */}
              <div className={`relative w-40 h-40 rounded-2xl overflow-hidden shadow-xl mb-6 ${isPlaying ? 'scale-100' : 'scale-95 grayscale-[30%]'} transition-all duration-500`}>
                <img src={track.cover} alt="Cover" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                {isPlaying && <Disc3 className="absolute bottom-2 right-2 size-6 text-white/50 animate-spin" style={{ animationDuration: '4s' }} />}
              </div>

              {/* Info */}
              <div className="text-center w-full mb-6">
                <h3 className="font-bold text-lg truncate">{track.title}</h3>
                <p className="text-sm text-muted-foreground truncate">{track.artist}</p>
              </div>

              {/* Progress */}
              <div className="w-full mb-6 space-y-2">
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden cursor-pointer">
                  <motion.div 
                    className="h-full bg-indigo-500 rounded-full"
                    style={{ width: `${(progress / track.duration) * 100}%` }}
                    layoutId="progress"
                  />
                </div>
                <div className="flex justify-between text-[10px] text-muted-foreground font-medium font-mono">
                  <span>{formatTime(progress)}</span>
                  <span>{formatTime(track.duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between w-full px-2 mb-4">
                <button className="text-muted-foreground hover:text-foreground"><Shuffle className="size-4" /></button>
                <div className="flex items-center gap-4">
                  <button onClick={() => setCurrentTrackIndex((i) => (i - 1 + MOCK_PLAYLIST.length) % MOCK_PLAYLIST.length)} className="text-foreground/80 hover:text-foreground">
                    <SkipBack className="size-5 fill-current" />
                  </button>
                  <button onClick={togglePlay} className="w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                    {isPlaying ? <Pause className="size-6" /> : <Play className="size-6 ml-1" />}
                  </button>
                  <button onClick={() => setCurrentTrackIndex((i) => (i + 1) % MOCK_PLAYLIST.length)} className="text-foreground/80 hover:text-foreground">
                    <SkipForward className="size-5 fill-current" />
                  </button>
                </div>
                <button className="text-muted-foreground hover:text-foreground"><Repeat className="size-4" /></button>
              </div>

              {/* Volume */}
              <div className="w-full flex items-center gap-2 px-2 opacity-80 hover:opacity-100 transition-opacity">
                <button onClick={handleMute} className="text-muted-foreground hover:text-foreground">
                  {volume === 0 || isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setIsMuted(false);
                    setVolume(parseFloat(e.target.value));
                  }}
                  className="flex-1 h-1 bg-muted rounded-lg appearance-none cursor-pointer accent-foreground"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
