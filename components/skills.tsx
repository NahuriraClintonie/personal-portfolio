'use client'

import { useInView } from 'react-intersection-observer'

const Skills = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  const skillCategories = [
    {
      category: 'Frontend',
      skills: ['React', 'Next.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'Bootstrap', 'Responsive Design']
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express.js', 'Java', 'Spring Boot', 'Flask', 'Django']
    },
    {
      category: 'Databases',
      skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'NoSQL', 'Firebase']
    },
    {
      category: 'AI & ML',
      skills: ['Machine Learning', 'AI Agents', 'Chatbots', 'Data Analysis', 'Model Fine-tuning']
    },
    {
      category: 'DevOps & Cloud',
      skills: ['AWS', 'Docker', 'Jenkins', 'GitHub Actions', 'Kubernetes', 'CI/CD']
    },
    {
      category: 'Tools & Other',
      skills: ['Git', 'Linux', 'Shell Scripting', 'WordPress', 'Agile Methodologies']
    }
  ]

  return (
    <section
      ref={ref}
      id="skills"
      className="py-32 px-6 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className={`space-y-12 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="space-y-3">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text">Skills & Technologies</h2>
            <p className="text-lg text-muted-foreground">Technologies and tools I work with</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((cat, index) => (
              <div
                key={index}
                className="glass-effect p-8 rounded-xl hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-lg font-bold text-foreground mb-5 flex items-center gap-2">
                  <span className="w-1 h-6 bg-gradient-to-b from-primary to-secondary rounded-full"></span>
                  {cat.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {cat.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-primary/10 border border-primary/20 text-foreground rounded-lg text-sm font-medium hover:bg-primary/20 hover:border-primary/40 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="glass-effect p-8 md:p-10 rounded-xl">
            <h3 className="text-xl font-bold text-foreground mb-6">Additional Competencies</h3>
            <div className="grid md:grid-cols-2 gap-6 text-muted-foreground">
              <div>
                <p className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-secondary rounded-full"></span>
                  Leadership & Soft Skills
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2"><span className="text-secondary">→</span> Team Collaboration & Building</li>
                  <li className="flex gap-2"><span className="text-secondary">→</span> Problem-Solving</li>
                  <li className="flex gap-2"><span className="text-secondary">→</span> Project Management</li>
                  <li className="flex gap-2"><span className="text-secondary">→</span> Mentoring & Knowledge Sharing</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  Professional Development
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2"><span className="text-accent">→</span> Technical Blogging & Writing</li>
                  <li className="flex gap-2"><span className="text-accent">→</span> Continuous Learning</li>
                  <li className="flex gap-2"><span className="text-accent">→</span> Adaptability</li>
                  <li className="flex gap-2"><span className="text-accent">→</span> Communication Skills</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
