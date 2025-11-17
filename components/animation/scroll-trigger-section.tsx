'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

interface ScrollTriggerSectionProps {
  children: React.ReactNode;
  onEnter?: () => void;
  className?: string;
}

export default function ScrollTriggerSection({ 
  children, 
  onEnter,
  className = ''
}: ScrollTriggerSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current!,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          onEnter?.();
          gsap.to(sectionRef.current!, {
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
          });
        },
      });
    });

    return () => ctx.revert();
  }, [onEnter]);

  return (
    <div ref={sectionRef} className={`opacity-0 ${className}`}>
      {children}
    </div>
  );
}
