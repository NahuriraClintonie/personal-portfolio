'use client';

import { motion, Variants, easeOut } from 'framer-motion';
import React from 'react';

interface StaggeredListProps {
  items: React.ReactNode[];
  className?: string;
  itemClassName?: string;
  delay?: number;
}

export default function StaggeredList({ 
  items,
  className = '',
  itemClassName = '',
  delay = 0
}: StaggeredListProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: delay,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { 
      opacity: 0,
      x: -20,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: easeOut, // ✅ fixed
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      {items.map((item, index) => (
        <motion.div
          key={index}
          className={itemClassName}
          variants={itemVariants}
        >
          {item}
        </motion.div>
      ))}
    </motion.div>
  );
}
