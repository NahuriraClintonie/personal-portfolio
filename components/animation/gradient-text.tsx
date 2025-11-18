'use client';

import { motion } from 'framer-motion';

interface GradientTextProps {
  text: string;
  className?: string;
  colors?: string[];
}

export default function GradientText({
  text,
  className = '',
  colors = ['#d4af37', '#ffffff', '#888888']
}: GradientTextProps) {
  const backgroundGradient = `linear-gradient(90deg, ${colors.join(', ')})`;

  return (
    <motion.div
      className={className}
      animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
      transition={{ duration: 6, repeat: Infinity }}
      style={{
        background: backgroundGradient,
        backgroundSize: '200% 200%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      } as any}
    >
      {text}
    </motion.div>
  );
}
