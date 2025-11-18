'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface RevealTextProps {
  text: string;
  className?: string;
  stagger?: number;
}

export default function RevealText({
  text,
  className = '',
  stagger = 0.05
}: RevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const words = text.split(' ');
    containerRef.current.innerHTML = words
      .map((word) => `<span class="inline-block overflow-hidden"><span class="inline-block">${word}</span></span>`)
      .join(' ');

    const spans = containerRef.current.querySelectorAll('span span');

    const ctx = gsap.context(() => {
      gsap.from(spans, {
        scrollTrigger: {
          trigger: containerRef.current!,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger,
        ease: 'power2.out',
      });
    });

    return () => ctx.revert();
  }, [text, stagger]);

  return (
    <div ref={containerRef} className={className} />
  );
}
