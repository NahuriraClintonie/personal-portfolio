'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

interface ScrollAnimationsSectionProps {
  children: React.ReactNode;
  className?: string;
  parallaxStrength?: number;
}

export default function ScrollAnimationsSection({ 
  children,
  className = '',
  parallaxStrength = 50
}: ScrollAnimationsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current!,
        start: 'top 80%',
        end: 'bottom 20%',
        onEnter: () => {
          gsap.to(contentRef.current!, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
          });
        },
      });

      // Parallax effect for background elements
      gsap.to(sectionRef.current!, {
        scrollTrigger: {
          trigger: sectionRef.current!,
          scrub: 1,
        },
        y: -parallaxStrength,
        duration: 1,
        ease: 'none',
      });

      return () => trigger.kill();
    });

    return () => ctx.revert();
  }, [parallaxStrength]);

  return (
    <div ref={sectionRef} className={`relative ${className}`}>
      <div 
        ref={contentRef}
        className="opacity-0 translate-y-8"
      >
        {children}
      </div>
    </div>
  );
}
