'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProgressBarProps {
  className?: string;
  color?: string;
}

export default function ProgressBar({
  className = '',
  color = 'bg-accent'
}: ProgressBarProps) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!barRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(barRef.current!, {
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
        },
        width: '100%',
        ease: 'none',
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className={`fixed top-0 left-0 h-1 ${color} ${className}`} ref={barRef} style={{ width: '0%' }} />
  );
}
