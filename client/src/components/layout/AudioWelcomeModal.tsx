import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, VolumeX, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAudioStore } from '@/store/audioStore';

export function AudioWelcomeModal() {
  const { hasAnsweredPrompt, setHasAnsweredPrompt, setMusicEnabled, setSfxEnabled } = useAudioStore();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!hasAnsweredPrompt) {
      // Small delay so it doesn't jarringly appear on instant load
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [hasAnsweredPrompt]);

  const handleSelection = (enable: boolean) => {
    setMusicEnabled(enable);
    setSfxEnabled(enable); // For simplicity, toggling both together in the initial prompt
    setHasAnsweredPrompt(true);
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-md bg-card/90 backdrop-blur-xl border border-border/50 rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden"
          >
            {/* Animated bg effects */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-fuchsia-500/20 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 mx-auto bg-gradient-to-tr from-indigo-500 to-fuchsia-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/20">
                <Headphones className="size-8 text-white" />
              </div>
              
              <h2 className="text-2xl font-bold mb-3 tracking-tight">Enhance Your Experience</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                This portfolio features a curated audio experience. Would you like to enable background music and sound effects?
              </p>
              
              <div className="flex flex-col gap-3">
                <Button 
                  onClick={() => handleSelection(true)}
                  className="w-full bg-foreground text-background hover:bg-foreground/90 h-12 text-md rounded-xl"
                >
                  <Music className="size-4 mr-2" /> Play Music
                </Button>
                <Button 
                  onClick={() => handleSelection(false)}
                  variant="outline"
                  className="w-full border-border/50 hover:bg-muted/50 h-12 text-md rounded-xl text-muted-foreground"
                >
                  <VolumeX className="size-4 mr-2" /> Continue Without Sound
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
