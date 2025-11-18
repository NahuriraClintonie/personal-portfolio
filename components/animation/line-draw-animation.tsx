'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface LineDrawAnimationProps {
  className?: string;
  duration?: number;
}

export default function LineDrawAnimation({
  className = '',
  duration = 2
}: LineDrawAnimationProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const lines = svgRef.current.querySelectorAll('line, path');
    
    lines.forEach((line) => {
      const length = (line as SVGGeometryElement).getTotalLength?.();
      if (length) {
        line.setAttribute('stroke-dasharray', String(length));
        line.setAttribute('stroke-dashoffset', String(length));
      }
    });

    const ctx = gsap.context(() => {
      gsap.to(lines, {
        scrollTrigger: {
          trigger: svgRef.current!,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        strokeDashoffset: 0,
        duration,
        stagger: 0.2,
        ease: 'power2.out',
      });
    });

    return () => ctx.revert();
  }, [duration]);

  return (
    <svg 
      ref={svgRef}
      className={className}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <line x1="10" y1="10" x2="90" y2="10" stroke="currentColor" strokeWidth="2" />
      <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="2" />
      <line x1="10" y1="90" x2="90" y2="90" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
