'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  className?: string;
  suffix?: string;
  prefix?: string;
}

export default function AnimatedNumber({
  value,
  duration = 2,
  className = '',
  suffix = '',
  prefix = ''
}: AnimatedNumberProps) {
  const numberRef = useRef<HTMLDivElement>(null);

  // IMPORTANT FIX: GSAP can only tween objects, not numbers
  const displayRef = useRef({ value: 0 });

  useEffect(() => {
    if (!numberRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(displayRef.current, {
        scrollTrigger: {
          trigger: numberRef.current!,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        value: value,      // tween this property
        duration: duration,
        ease: 'power2.out',
        onUpdate: () => {
          if (numberRef.current) {
            numberRef.current.textContent =
              `${prefix}${Math.round(displayRef.current.value)}${suffix}`;
          }
        }
      });
    });

    return () => ctx.revert();
  }, [value, duration, prefix, suffix]);

  return (
    <div 
      ref={numberRef} 
      className={className}
    >
      {prefix}0{suffix}
    </div>
  );
}
