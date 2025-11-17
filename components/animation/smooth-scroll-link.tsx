'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface SmoothScrollLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  underlineWidth?: string;
}

export default function SmoothScrollLink({
  href,
  children,
  className = '',
  underlineWidth = 'w-0'
}: SmoothScrollLinkProps) {
  return (
    <Link href={href}>
      <motion.span
        className={`relative cursor-pointer ${className}`}
        whileHover={{ color: 'var(--accent)' }}
        transition={{ duration: 0.3 }}
      >
        {children}
        <motion.span
          className={`absolute bottom-0 left-0 h-0.5 bg-accent ${underlineWidth}`}
          whileHover={{ width: '100%' }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        />
      </motion.span>
    </Link>
  );
}
