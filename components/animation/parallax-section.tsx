'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxSectionProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  offset?: number;
}

export default function ParallaxSection({ 
  children,
  className = '',
  speed = -0.5,
  offset = 0
}: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !backgroundRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(backgroundRef.current!, {
        scrollTrigger: {
          trigger: sectionRef.current!,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
          markers: false,
        },
        y: offset + (window.innerHeight * speed),
        ease: 'none',
      });

      // Reveal animation on scroll
      gsap.from(sectionRef.current!, {
        scrollTrigger: {
          trigger: sectionRef.current!,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1,
        },
        opacity: 0.5,
        filter: 'blur(10px)',
        ease: 'none',
      });
    });

    return () => ctx.revert();
  }, [speed, offset]);

  return (
    <div ref={sectionRef} className={className}>
      <div ref={backgroundRef} className="w-full h-full">
        {children}
      </div>
    </div>
  );
}
