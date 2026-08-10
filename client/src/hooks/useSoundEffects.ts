import { useCallback } from 'react';
import { useAudioStore } from '@/store/audioStore';

// Web Audio API Context for generating UI sounds without external assets
let audioContext: AudioContext | null = null;

const playTone = (frequency: number, type: OscillatorType, duration: number, volumeLevel: number) => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  
  // Fade out to prevent popping
  gainNode.gain.setValueAtTime(volumeLevel, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
};

export const useSoundEffects = () => {
  const { isSfxEnabled, volume } = useAudioStore();

  const playHover = useCallback(() => {
    if (!isSfxEnabled) return;
    playTone(400, 'sine', 0.1, volume * 0.1); // Soft blip
  }, [isSfxEnabled, volume]);

  const playClick = useCallback(() => {
    if (!isSfxEnabled) return;
    playTone(600, 'sine', 0.1, volume * 0.2); // Sharp blip
  }, [isSfxEnabled, volume]);

  const playSuccess = useCallback(() => {
    if (!isSfxEnabled) return;
    // Chime
    playTone(440, 'sine', 0.1, volume * 0.2);
    setTimeout(() => playTone(554, 'sine', 0.15, volume * 0.2), 100);
    setTimeout(() => playTone(659, 'sine', 0.3, volume * 0.2), 200);
  }, [isSfxEnabled, volume]);

  const playNotification = useCallback(() => {
    if (!isSfxEnabled) return;
    playTone(800, 'triangle', 0.1, volume * 0.15);
    setTimeout(() => playTone(800, 'triangle', 0.2, volume * 0.15), 100);
  }, [isSfxEnabled, volume]);

  return { playHover, playClick, playSuccess, playNotification };
};
