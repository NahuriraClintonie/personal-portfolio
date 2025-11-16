'use client'

import { useInView } from 'react-intersection-observer'

const Experience = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  const experiences = [
    {
      title: 'Project Management Officer & Web & AI Engineer',
      company: 'AIBOS Uganda (Affiliate to AIBOS Japan)',
      period: 'Jan 2025 - Present',
      responsibilities: [
        'Lead and manage AI-driven web application projects under the Project Management Office',
        'Oversee project teams, guide development strategies, and mentor engineers',
        'Develop intelligent, AI-powered web applications and contribute to ML research',
        'Collaborate across teams to design efficient systems and ensure scalable solutions',
      ]
    },
    {
      title: 'Junior Fullstack Developer',
      company: 'Pahappa Company Limited',
      period: 'May 2024 - Sept 2024',
      responsibilities: [
        'Developed and maintained full-stack web applications using Java, Spring, JSF, Hibernate, MySQL, and React',
        'Collaborated with cross-functional teams to define, design, and ship new features',
        'Mentored and trained interns, guiding best practices and professional development',
        'Participated in code reviews ensuring code integrity and organization',
      ]
    },
    {
      title: 'Probationary Junior Developer',
      company: 'Pahappa Company Limited',
      period: 'Aug 2023 - May 2024',
      responsibilities: [
        'Assisted in developing web applications focusing on client-side and server-side logic',
        'Tested and deployed applications ensuring high performance and responsiveness',
        'Integrated user-facing elements developed by front-end developers with server-side logic',
        'Contributed to the training of new interns',
      ]
    },
    {
      title: 'Software Developer Intern',
      company: 'Pahappa Company Limited',
      period: 'Jun 2023 - Aug 2023',
      responsibilities: [
        'Gained practical experience in web development on real-world projects',
        'Learned and applied industry-standard practices under senior developer supervision',
        'Supported the development team in building and maintaining web applications',
        'Engaged in project meetings and contributed to troubleshooting tasks',
      ]
    }
  ]

  return (
    <section
      ref={ref}
      id="experience"
      className="py-32 px-6 relative overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className={`space-y-12 ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="space-y-3">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text">Experience</h2>
            <p className="text-lg text-muted-foreground">My professional journey and growth</p>
          </div>
          
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="glass-effect p-8 rounded-xl hover-lift border-l-4 border-primary group transition-all"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-1">{exp.title}</h3>
                    <p className="text-secondary font-medium text-sm md:text-base">{exp.company}</p>
                  </div>
                  <p className="text-sm text-muted-foreground whitespace-nowrap">{exp.period}</p>
                </div>
                
                <ul className="space-y-3">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} className="text-muted-foreground flex gap-3">
                      <span className="text-accent font-bold text-lg shrink-0">✦</span>
                      <span className="text-sm md:text-base leading-relaxed">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
