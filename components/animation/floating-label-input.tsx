'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface FloatingLabelInputProps {
  label: string;
  type?: string;
  className?: string;
}

export default function FloatingLabelInput({
  label,
  type = 'text',
  className = ''
}: FloatingLabelInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  return (
    <div className={`relative ${className}`}>
      <input
        type={type}
        className="w-full px-4 py-3 bg-secondary text-foreground rounded-lg border border-border/50 focus:border-accent outline-none transition-colors"
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          setIsFocused(false);
          setHasValue(e.target.value !== '');
        }}
        onChange={(e) => setHasValue(e.target.value !== '')}
      />
      <motion.label
        className="absolute left-4 top-3 text-muted-foreground pointer-events-none"
        animate={{
          y: isFocused || hasValue ? -24 : 0,
          scale: isFocused || hasValue ? 0.85 : 1,
          color: isFocused ? 'var(--accent)' : 'var(--muted-foreground)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {label}
      </motion.label>
    </div>
  );
}
