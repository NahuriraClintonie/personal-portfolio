'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface AudioReactiveContainerProps {
  children: React.ReactNode;
  className?: string;
  sensitivity?: number;
}

export default function AudioReactiveContainer({
  children,
  className = '',
  sensitivity = 0.1,
}: AudioReactiveContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [frequency, setFrequency] = useState(0);
  const [isListening, setIsListening] = useState(false);

  const detectFrequency = useCallback(() => {
    if (!analyserRef.current || !dataArrayRef.current) return;

    // ✅ FINAL FIX: Cast at the call site where the error occurs
    analyserRef.current.getByteFrequencyData(dataArrayRef.current as Uint8Array<ArrayBuffer>);

    const average =
      dataArrayRef.current.reduce((acc, val) => acc + val, 0) /
      dataArrayRef.current.length;

    setFrequency(average * sensitivity);

    animationFrameRef.current = requestAnimationFrame(detectFrequency);
  }, [sensitivity]);

  const initAudioContext = useCallback(async () => {
    if (isListening) return;

    try {
      const audioContext =
        new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.8;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);

      audioContextRef.current = audioContext;
      analyserRef.current = analyser;
      streamRef.current = stream;

      dataArrayRef.current = new Uint8Array(analyser.frequencyBinCount);

      setIsListening(true);
    } catch (err) {
      console.error('Audio initialization failed:', err);
    }
  }, [isListening]);

  useEffect(() => {
    if (isListening) {
      detectFrequency();
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isListening, detectFrequency]);

  useEffect(() => {
    const button = containerRef.current?.querySelector('[data-audio-trigger]');
    
    if (button) {
      button.addEventListener('click', initAudioContext);
      
      return () => {
        button.removeEventListener('click', initAudioContext);
      };
    }
  }, [initAudioContext]);

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      
      if (audioContextRef.current?.state !== 'closed') {
        audioContextRef.current?.close();
      }
    };
  }, []);

  return (
    <motion.div
      ref={containerRef}
      className={className}
      animate={{
        scale: 1 + frequency * 0.01,
        boxShadow: `0 0 ${20 + frequency}px rgba(212, 175, 55, ${
          0.3 + frequency * 0.001
        })`,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {children}
    </motion.div>
  );
}