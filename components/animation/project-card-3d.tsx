'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useRef, useState } from 'react';

interface ProjectCard3DProps {
  project: {
    id: number;
    title: string;
    category: string;
    description: string;
    image: string;
    tags: string[];
  };
  isHovered: boolean;
  onClick: () => void;
  index: number;
}

export default function ProjectCard3D({ 
  project, 
  isHovered, 
  onClick,
  index 
}: ProjectCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      className="group cursor-pointer h-full perspective"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      style={{
        transformStyle: 'preserve-3d',
        transform: isHovered 
          ? `perspective(1000px) rotateX(${mousePosition.y * 5}deg) rotateY(${mousePosition.x * 5}deg)` 
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
      } as any}
    >
      <div className="relative overflow-hidden rounded-lg bg-card border border-border h-80 mb-4">
        <motion.div
          className="w-full h-full relative"
          initial={{ scale: 1 }}
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.4 }}
        >
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Enhanced overlay with gradient */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.8 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Category badge with animation */}
        <motion.div
          className="absolute top-4 left-4 px-3 py-1 bg-accent/90 text-accent-foreground text-sm font-semibold rounded-full"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {project.category}
        </motion.div>
      </div>

      {/* Card content with staggered animations */}
      <div className="relative z-10">
        <motion.h3
          className="text-2xl font-bold mb-2 flex items-center gap-2"
          initial={{ color: 'currentColor' }}
          animate={{ color: isHovered ? '#d4af37' : 'currentColor' }}
          transition={{ duration: 0.3 }}
        >
          {project.title}
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowRight size={20} />
          </motion.span>
        </motion.h3>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tags with micro-interactions */}
        <div className="flex gap-2 flex-wrap">
          {project.tags.map((tag, tagIndex) => (
            <motion.span
              key={tag}
              className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: tagIndex * 0.05 }}
              whileHover={{ scale: 1.1, backgroundColor: '#d4af37', color: '#0f0f0f' }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
