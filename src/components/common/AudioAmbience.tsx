'use client';

import React, { useState, useEffect, useRef } from 'react';

export default function AudioAmbience() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const compressorRef = useRef<DynamicsCompressorNode | null>(null);
  const oscNodesRef = useRef<{ osc: OscillatorNode; gain: GainNode }[]>([]);
  const chimeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Play a soft crystal chime note
  const playChimeNote = (ctx: AudioContext, freq: number, startTime: number, volume = 0.3) => {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, startTime);
      filter.Q.setValueAtTime(3.0, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(volume, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.6);

      osc.connect(filter);
      filter.connect(gain);

      if (masterGainRef.current) {
        gain.connect(masterGainRef.current);
      } else {
        gain.connect(ctx.destination);
      }

      osc.start(startTime);
      osc.stop(startTime + 1.8);
    } catch {
      // Audio context may be suspended
    }
  };

  // Play ascending intro chord arpeggio on start
  const playIntroArpeggio = (ctx: AudioContext) => {
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      playChimeNote(ctx, freq, now + idx * 0.12, 0.35);
    });
  };

  const startAmbience = async () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioCtx();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      // Dynamics Compressor to prevent distortion
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-14, ctx.currentTime);
      compressor.knee.setValueAtTime(24, ctx.currentTime);
      compressor.ratio.setValueAtTime(8, ctx.currentTime);
      compressor.attack.setValueAtTime(0.003, ctx.currentTime);
      compressor.release.setValueAtTime(0.25, ctx.currentTime);
      compressor.connect(ctx.destination);
      compressorRef.current = compressor;

      // Master Gain
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 1.0);
      master.connect(compressor);
      masterGainRef.current = master;

      // Play immediate intro arpeggio
      playIntroArpeggio(ctx);

      // Lush 5-voice ambient drone chord
      const chordFrequencies = [110, 164.81, 220, 277.18, 329.63, 440];
      const nodes: { osc: OscillatorNode; gain: GainNode }[] = [];

      chordFrequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.detune.setValueAtTime((idx - 2.5) * 6, ctx.currentTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(600 + idx * 120, ctx.currentTime);
        filter.Q.setValueAtTime(1.8, ctx.currentTime);

        const voiceGain = idx === 0 ? 0.2 : 0.14;
        oscGain.gain.setValueAtTime(voiceGain, ctx.currentTime);

        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(master);

        osc.start();
        nodes.push({ osc, gain: oscGain });
      });

      oscNodesRef.current = nodes;
      setIsPlaying(true);

      // Harmonic crystal chimes every 3.5 seconds
      const pentatonicChimes = [523.25, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
      chimeIntervalRef.current = setInterval(() => {
        if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
          const randomFreq = pentatonicChimes[Math.floor(Math.random() * pentatonicChimes.length)];
          playChimeNote(audioCtxRef.current, randomFreq, audioCtxRef.current.currentTime + 0.05, 0.22);
        }
      }, 3400);
    } catch {
      setIsPlaying(false);
    }
  };

  const stopAmbience = () => {
    try {
      if (chimeIntervalRef.current) {
        clearInterval(chimeIntervalRef.current);
        chimeIntervalRef.current = null;
      }

      if (masterGainRef.current && audioCtxRef.current) {
        const ctx = audioCtxRef.current;
        masterGainRef.current.gain.cancelScheduledValues(ctx.currentTime);
        masterGainRef.current.gain.setValueAtTime(masterGainRef.current.gain.value, ctx.currentTime);
        masterGainRef.current.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

        setTimeout(() => {
          oscNodesRef.current.forEach(({ osc }) => {
            try {
              osc.stop();
              osc.disconnect();
            } catch {
              // Ignore already stopped
            }
          });
          oscNodesRef.current = [];
          if (ctx.state !== 'closed') {
            ctx.suspend();
          }
        }, 400);
      }
      setIsPlaying(false);
    } catch {
      setIsPlaying(false);
    }
  };

  const toggleSound = async () => {
    if (!isPlaying) {
      await startAmbience();
    } else {
      stopAmbience();
    }
  };

  useEffect(() => {
    return () => {
      if (chimeIntervalRef.current) {
        clearInterval(chimeIntervalRef.current);
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        try {
          audioCtxRef.current.close();
        } catch {
          // Closed
        }
      }
    };
  }, []);

  return (
    <button
      type="button"
      onClick={toggleSound}
      data-cursor-text={isPlaying ? 'MUTE' : 'SOUND'}
      title={isPlaying ? 'Mute ambient sound' : 'Enable ambient sound'}
      aria-label={isPlaying ? 'Mute ambient sound' : 'Enable ambient sound'}
      className={`group relative flex items-center justify-center space-x-1.5 xs:space-x-2 px-2.5 py-2 min-h-[44px] min-w-[44px] xs:px-3 xs:py-1.5 rounded-full border transition-all duration-300 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522] ${
        isPlaying
          ? 'bg-[#f26522] border-[#f26522] text-white font-bold shadow-[0_0_16px_rgba(242,101,34,0.35)]'
          : 'bg-[#0f0f14]/75 backdrop-blur-md border-white/[0.08] text-white/60 hover:text-white hover:border-white/20 shadow-sm'
      }`}
    >
      <div className="flex items-end space-x-0.5 h-3 w-3 shrink-0" aria-hidden="true">
        <span
          className={`w-0.5 bg-current rounded-full transition-all duration-200 ${
            isPlaying ? 'h-full animate-[pulse_0.6s_ease-in-out_infinite]' : 'h-1.5'
          }`}
        />
        <span
          className={`w-0.5 bg-current rounded-full transition-all duration-200 ${
            isPlaying ? 'h-2/3 animate-[pulse_0.9s_ease-in-out_infinite_0.15s]' : 'h-2.5'
          }`}
        />
        <span
          className={`w-0.5 bg-current rounded-full transition-all duration-200 ${
            isPlaying ? 'h-full animate-[pulse_0.75s_ease-in-out_infinite_0.3s]' : 'h-1'
          }`}
        />
        <span
          className={`w-0.5 bg-current rounded-full transition-all duration-200 ${
            isPlaying ? 'h-1/2 animate-[pulse_1.1s_ease-in-out_infinite_0.1s]' : 'h-2'
          }`}
        />
      </div>

      <span className="hidden xs:inline-block font-mono-meta tracking-[0.12em] text-[9.5px] sm:text-[10px] uppercase font-semibold">
        {isPlaying ? 'ATMOSPHERE' : 'SOUND'}
      </span>
    </button>
  );
}
