'use client';

import { useRef, useMemo } from 'react';
import { motion, useScroll, useTransform, Variants, useReducedMotion } from 'framer-motion';
import ProjectCard3D from './project-card-3d';
import ScrollTriggerSection from '@/components/animation/scroll-trigger-section';

// ------------------------
//  Variants (outside component for stability)
// ------------------------
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut' as const,
    },
  },
};

// ------------------------
//  Component
// ------------------------
export default function ProjectGrid({
  onSelectProject,
}: {
  onSelectProject: (project: any) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  // Memoize project list — no re-renders or re-allocations
  const PROJECTS = useMemo(
    () => [
      {
        id: 1,
        title: 'Digital Experience',
        category: 'Web Design',
        description: 'A cutting-edge digital platform reshaping user interaction',
        image: '/modern-digital-interface-design.jpg',
        tags: ['Design', 'Development', 'UX/UI'],
      },
      {
        id: 2,
        title: 'Brand Identity',
        category: 'Branding',
        description: 'Comprehensive visual language for modern enterprises',
        image: '/minimalist-brand-identity.jpg',
        tags: ['Branding', 'Design', 'Strategy'],
      },
      {
        id: 3,
        title: 'Motion Graphics',
        category: 'Animation',
        description: 'Dynamic animations that tell compelling stories',
        image: '/abstract-motion-graphics-animation.jpg',
        tags: ['Animation', 'Motion', 'Creative'],
      },
      {
        id: 4,
        title: 'E-Commerce Platform',
        category: 'Development',
        description: 'Seamless shopping experience with advanced features',
        image: '/modern-ecommerce-platform.png',
        tags: ['Development', 'UX', 'Tech'],
      },
      {
        id: 5,
        title: 'Visual Storytelling',
        category: 'Photography',
        description: 'Compelling visual narratives through imagery',
        image: '/professional-photography-visual-storytelling.jpg',
        tags: ['Photography', 'Creative', 'Content'],
      },
      {
        id: 6,
        title: 'Interactive Installation',
        category: 'Experience Design',
        description: 'Immersive digital experience design',
        image: '/interactive-art-installation-experience.jpg',
        tags: ['Installation', 'Experience', 'Tech'],
      },
      {
        id: 7,
        title: 'AR Navigation',
        category: 'Augmented Reality',
        description: 'Next-generation navigation using augmented reality technology',
        image: '/augmented-reality-navigation-ar-app.jpg',
        tags: ['AR', 'Navigation', 'Tech'],
      },
      {
        id: 8,
        title: 'Immersive Theater',
        category: 'Digital Art',
        description: 'Interactive theater blending physical & digital worlds',
        image: '/immersive-digital-art-theater-experience.jpg',
        tags: ['Art', 'Experience', 'Interactive'],
      },
      {
        id: 9,
        title: 'Data Visualization',
        category: 'Analytics',
        description: 'Complex data transformed into beautiful visual insights',
        image: '/data-visualization-analytics-dashboard.jpg',
        tags: ['Analytics', 'Data', 'Design'],
      },
    ],
    []
  );

  // Scroll parallax
  const { scrollY } = useScroll();
  const yTransform = useTransform(
    scrollY,
    [0, 500],
    prefersReducedMotion ? [0, 0] : [0, -100],
  );

  return (
    <ScrollTriggerSection
      onEnter={() => console.log('[v0] Projects section entered')}
      className="py-24 px-4 md:px-8 lg:px-16 bg-background relative will-change-transform"
    >
      <motion.div
        ref={containerRef}
        className="max-w-7xl mx-auto"
        style={{ y: yTransform }}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.22 }}
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-accent">Work</span>
          </h2>
          <div className="w-20 h-1 bg-accent" />
        </motion.div>

        {/* Grid */}
        <motion.div
          className="
            grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 
            gap-6 lg:gap-8 
            will-change-transform
          "
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.22 }}
        >
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group block will-change-transform"
            >
              <ProjectCard3D
                project={project}
                // CSS hover replaces React hover logic →
                // We pass only the group wrapper class for hover detection
                isHovered={false}
                onClick={() => onSelectProject(project)}
                index={index}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Decorative blur elements */}
      <div className="absolute top-1/2 -left-32 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-32 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
    </ScrollTriggerSection>
  );
}
