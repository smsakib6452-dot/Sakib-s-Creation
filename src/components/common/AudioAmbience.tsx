'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioAmbience() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const isSetupRef = useRef(false);

  const initAudio = () => {
    if (isSetupRef.current) return;

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Create rich ambient chord frequencies (A=432Hz harmonic base: 108Hz, 216Hz, 324Hz, 432Hz, 648Hz)
      const freqs = [108, 216, 324, 432, 648];
      const oscs: OscillatorNode[] = [];

      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // Subtle detune for lush chorus effect
        osc.detune.setValueAtTime((idx - 2) * 4, ctx.currentTime);

        // Lowpass warm cinematic filter
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(450 + idx * 80, ctx.currentTime);
        filter.Q.setValueAtTime(1.2, ctx.currentTime);

        // Individual gains
        oscGain.gain.setValueAtTime(0.04 / (idx + 1), ctx.currentTime);

        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(masterGain);

        osc.start();
        oscs.push(osc);
      });

      oscillatorsRef.current = oscs;
      isSetupRef.current = true;
    } catch (e) {
      console.warn('Web Audio API not supported or blocked:', e);
    }
  };

  const toggleSound = () => {
    if (!isSetupRef.current) {
      initAudio();
    }

    if (!audioCtxRef.current || !gainNodeRef.current) return;

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }

    const ctx = audioCtxRef.current;
    const gain = gainNodeRef.current;

    if (!isPlaying) {
      // Fade in smoothly over 1.8 seconds
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 1.8);
      setIsPlaying(true);
    } else {
      // Fade out smoothly over 0.8 seconds
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <button
      onClick={toggleSound}
      data-cursor-text={isPlaying ? 'MUTE' : 'SOUND'}
      className="group relative flex items-center space-x-2 px-3 py-1.5 rounded-full border border-white/10 bg-[#13131a]/80 backdrop-blur-md text-white/70 hover:text-[#f26522] hover:border-[#f26522]/40 transition-all duration-300 select-none text-xs"
      aria-label={isPlaying ? 'Mute ambient sound' : 'Enable ambient sound'}
    >
      <div className="flex items-end space-x-0.5 h-3 w-3.5">
        <span
          className={`w-0.5 bg-current rounded-full transition-all ${
            isPlaying ? 'h-full animate-[pulse_0.8s_ease-in-out_infinite]' : 'h-1'
          }`}
        />
        <span
          className={`w-0.5 bg-current rounded-full transition-all ${
            isPlaying ? 'h-2/3 animate-[pulse_1.1s_ease-in-out_infinite_0.2s]' : 'h-2'
          }`}
        />
        <span
          className={`w-0.5 bg-current rounded-full transition-all ${
            isPlaying ? 'h-full animate-[pulse_0.9s_ease-in-out_infinite_0.4s]' : 'h-1'
          }`}
        />
        <span
          className={`w-0.5 bg-current rounded-full transition-all ${
            isPlaying ? 'h-1/2 animate-[pulse_1.3s_ease-in-out_infinite_0.1s]' : 'h-1.5'
          }`}
        />
      </div>

      <span className="font-mono-meta tracking-wider text-[10px] uppercase font-medium">
        {isPlaying ? 'ATMOSPHERE ON' : 'SOUND'}
      </span>
    </button>
  );
}
