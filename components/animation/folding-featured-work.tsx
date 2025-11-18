'use client';

import { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface FeaturedProject {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  gradient: string;
}

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 1,
    title: 'Neural Interface',
    category: 'Innovation',
    description: 'Cutting-edge neural technology interface for modern interaction',
    image: '/futuristic-neural-interface-technology.jpg',
    tags: ['Tech', 'AI', 'Design'],
    gradient: 'from-blue-500/20 to-purple-500/20',
  },
  {
    id: 2,
    title: 'Kinetic Energy',
    category: 'Motion Design',
    description: 'Dynamic motion system bringing life to digital experiences',
    image: '/kinetic-energy-motion-design.jpg',
    tags: ['Motion', 'Animation', 'Creative'],
    gradient: 'from-orange-500/20 to-red-500/20',
  },
  {
    id: 3,
    title: 'Digital Canvas',
    category: 'Experience Design',
    description: 'Immersive digital platform for creative expression',
    image: '/digital-canvas-creative-platform.jpg',
    tags: ['UX/UI', 'Design', 'Interactive'],
    gradient: 'from-pink-500/20 to-purple-500/20',
  },
  {
    id: 4,
    title: 'Quantum Flow',
    category: 'Web Development',
    description: 'High-performance application with quantum-level optimization',
    image: '/quantum-flow-optimization-web.jpg',
    tags: ['Development', 'Performance', 'Tech'],
    gradient: 'from-cyan-500/20 to-blue-500/20',
  },
  {
    id: 5,
    title: 'Sonic Branding',
    category: 'Audio Design',
    description: 'Auditory identity system for modern brands',
    image: '/sonic-audio-branding-design.jpg',
    tags: ['Audio', 'Branding', 'Creative'],
    gradient: 'from-green-500/20 to-emerald-500/20',
  },
  {
    id: 6,
    title: 'Metaverse Realm',
    category: '3D Experience',
    description: 'Immersive 3D world for digital interaction and commerce',
    image: '/metaverse-3d-immersive-world.jpg',
    tags: ['3D', 'WebGL', 'Experience'],
    gradient: 'from-indigo-500/20 to-blue-500/20',
  },
  {
    id: 7,
    title: 'Chromatic Vision',
    category: 'Photography',
    description: 'Visual storytelling through advanced chromatic techniques',
    image: '/chromatic-vision-photography-art.jpg',
    tags: ['Photography', 'Visual', 'Art'],
    gradient: 'from-violet-500/20 to-purple-500/20',
  },
  {
    id: 8,
    title: 'Synthetic Soul',
    category: 'AI Integration',
    description: 'AI-powered personalization engine for human connection',
    image: '/synthetic-soul-ai-personalization.jpg',
    tags: ['AI', 'Innovation', 'UX'],
    gradient: 'from-amber-500/20 to-orange-500/20',
  },
];

interface FoldingCardProps {
  project: FeaturedProject;
  index: number;
  scrollProgress: number;
  totalCards: number;
}

function FoldingCard({ project, index, scrollProgress, totalCards }: FoldingCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  const zIndex = totalCards - index;
  const foldProgress = Math.min(scrollProgress * 1.5 - index * 0.08, 1);
  const unfoldProgress = Math.max(1 - foldProgress, 0);

  // Correctly calculated rotation values
  const rotationX = foldProgress * -75;
  const rotationY = (index % 2 === 0 ? -1 : 1) * foldProgress * 15;

  const scale = unfoldProgress * 0.9 + 0.1;
  const translateZ = foldProgress * -100;
  const translateY = foldProgress * 20;

  return (
    <motion.div
      ref={cardRef}
      className="absolute w-full"
      style={{
        zIndex: Math.round(zIndex - foldProgress * 5),
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 50 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      onViewportEnter={() => setIsInView(true)}
      onViewportLeave={() => setIsInView(false)}
    >
      <motion.div
        className="rounded-2xl overflow-hidden h-96 bg-card border border-border/50 shadow-2xl cursor-pointer"
        style={{
          rotateX: rotationX,
          rotateY: rotationY,
          z: translateZ,
          y: translateY,
          scale,
          transformStyle: 'preserve-3d',
          perspective: 1200,
        } as any}
        whileHover={{
          rotateX: rotationX * 0.8,
          rotateY: rotationY * 0.8,
          scale: scale * 1.02,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        onClick={() => console.log('Clicked project:', project.title)}
      >
        {/* Image container */}
        <div className="relative w-full h-full overflow-hidden">
          <Image
            src={project.image || '/placeholder.svg'}
            alt={project.title}
            fill
            className="object-cover"
          />
          <motion.div
            className={`absolute inset-0 bg-gradient-to-t ${project.gradient}`}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: foldProgress * 0.7 + 0.3 }}
            transition={{ duration: 0.3 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90" />

          <motion.div
            className="absolute top-6 left-6 px-4 py-2 bg-accent/90 text-accent-foreground text-sm font-bold rounded-full"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            {project.category}
          </motion.div>

          <div className="absolute inset-0 flex flex-col justify-end p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-3xl font-bold mb-2 flex items-center gap-3">
                    {project.title}
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: foldProgress > 0.5 ? 1 : 0, x: foldProgress > 0.5 ? 0 : -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowRight size={24} className="text-accent" />
                    </motion.span>
                  </h3>
                  <p className="text-foreground/70 text-sm max-w-md">{project.description}</p>
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                {project.tags.map((tag, idx) => (
                  <motion.span
                    key={tag}
                    className="px-3 py-1 text-xs bg-accent/20 text-accent font-medium rounded-full border border-accent/30"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: isInView ? 1 : 0, scale: isInView ? 1 : 0.8 }}
                    transition={{ delay: 0.4 + idx * 0.05, duration: 0.3 }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

interface FoldingFeaturedWorkProps {
  onSelectProject?: (project: FeaturedProject) => void;
}

export default function FoldingFeaturedWork({ onSelectProject }: FoldingFeaturedWorkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scrollProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollProgress.onChange((latest) => {
      setProgress(latest);
    });
    return () => unsubscribe();
  }, [scrollProgress]);

  return (
    <section
      ref={containerRef}
      className="relative py-32 px-4 md:px-8 lg:px-16 bg-background/50 overflow-hidden"
    >
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none"
        animate={{
          x: Math.sin(progress * Math.PI) * 50,
          y: Math.cos(progress * Math.PI) * 50,
        }}
        transition={{ type: 'tween', duration: 0 }}
      />
      <div className="max-w-6xl mx-auto relative">
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Featured <span className="text-accent">Work</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Scroll to see our featured projects fold into layers of creative excellence
          </p>
        </motion.div>

        <div className="relative h-[600px] perspective">
          {FEATURED_PROJECTS.map((project, index) => (
            <FoldingCard
              key={project.id}
              project={project}
              index={index}
              scrollProgress={progress}
              totalCards={FEATURED_PROJECTS.length}
            />
          ))}
        </div>

        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 mt-12 text-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-foreground/50 text-sm mb-2">Scroll to explore</p>
          <div className="flex justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-1 h-6 bg-accent/40 rounded-full"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
