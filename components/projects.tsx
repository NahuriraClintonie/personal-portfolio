'use client'

import { useInView } from 'react-intersection-observer'
import { ExternalLink } from 'lucide-react'

const Projects = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  const projects = [
    {
      name: 'Automated Invoicing System',
      description: 'Full-stack web application for automated invoice generation and management',
      tech: ['Java', 'Spring Boot', 'React', 'MySQL']
    },
    {
      name: 'Pahappa Custom CRM',
      description: 'Enterprise Customer Relationship Management system for business operations',
      tech: ['Java', 'Spring', 'React', 'PostgreSQL']
    },
    {
      name: 'Mildi Web Application',
      description: 'Modern web platform with full-stack capabilities and responsive design',
      tech: ['React', 'Node.js', 'MongoDB']
    },
    {
      name: 'Inventory Management System',
      description: 'Comprehensive inventory tracking and management solution',
      tech: ['Java', 'MySQL', 'JSF']
    },
    {
      name: 'Beauty Salon Management System',
      description: 'Complete salon operations management with booking and billing features',
      tech: ['Full Stack', 'Database Design', 'User Management']
    },
    {
      name: 'Kimwanyi Sacco Management System',
      description: 'Financial management system for savings and credit cooperative',
      tech: ['Full Stack Development', 'Database', 'Security']
    },
  ]

  return (
    <section
      ref={ref}
      id="projects"
      className="py-32 px-6 relative overflow-hidden bg-card/20"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className={`space-y-12 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="space-y-3">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text">Featured Projects</h2>
            <p className="text-lg text-muted-foreground">Showcasing my technical expertise and creativity</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="glass-effect p-8 rounded-xl hover-lift group overflow-hidden relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors"></div>
                <div className="relative">
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-3">{project.name}</h3>
                  <p className="text-muted-foreground mb-4 text-sm md:text-base leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-xs md:text-sm px-3 py-1 bg-primary/15 text-primary rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <button className="text-secondary hover:text-accent transition-colors flex items-center gap-1 text-sm font-medium group/btn">
                    View Project <ExternalLink size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
