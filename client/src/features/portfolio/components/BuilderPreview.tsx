import { usePortfolioStore } from '@/store/portfolioStore';
import type { IPortfolioSection } from '../api/portfolio.api';
import { motion } from 'framer-motion';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { ChatWidget } from './ChatWidget';

// Renderers for different sections
const SectionRenderer = ({ section, theme }: { section: IPortfolioSection, theme: any }) => {
  if (!section.isVisible) return null;

  const style = { fontFamily: theme.fontFamily };

  switch (section.type) {
    case 'Hero':
      return (
        <section className="min-h-[70vh] flex flex-col items-center justify-center text-center p-8 relative overflow-hidden" style={style}>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 pointer-events-none" />
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 z-10" style={{ color: theme.primaryColor }}>
            {section.content?.title || 'Your Name'}
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 font-light max-w-2xl z-10">
            {section.content?.subtitle || 'I build digital experiences.'}
          </p>
          <div className="mt-8 z-10 flex gap-4 text-white">
            <button 
              className={`px-6 py-3 font-semibold transition-transform hover:scale-105 ${theme.preset === 'Cyberpunk' ? 'uppercase tracking-[0.2em] shadow-[0_0_15px_currentColor]' : ''}`}
              style={{ 
                backgroundColor: theme.primaryColor, 
                color: '#ffffff', 
                borderRadius: theme.buttonStyle === 'pill' ? '9999px' : theme.buttonStyle === 'square' ? '0' : '8px'
              }}
            >
              Contact Me
            </button>
            <button 
              className={`px-6 py-3 font-semibold border transition-colors hover:bg-white/10 ${theme.preset === 'Cyberpunk' ? 'uppercase tracking-[0.2em]' : ''}`}
              style={{ 
                borderColor: theme.primaryColor, 
                color: theme.primaryColor,
                borderRadius: theme.buttonStyle === 'pill' ? '9999px' : theme.buttonStyle === 'square' ? '0' : '8px'
              }}
            >
              View Projects
            </button>
          </div>
        </section>
      );
    case 'About':
      return (
        <section className="py-20 px-8 max-w-4xl mx-auto" style={style}>
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-4 text-white">
            <span style={{ color: theme.primaryColor }}>01.</span> About Me
            <div className="flex-1 h-[1px] bg-white/20 ml-4" />
          </h2>
          <p className="text-lg text-slate-200 leading-relaxed font-normal">
            {section.content?.description || 'Write something interesting about yourself here. What drives you?'}
          </p>
        </section>
      );
    case 'Projects': {
      const projects = Array.isArray(section.content?.projects) ? section.content.projects : [];

      return (
        <section className="py-24 px-4 md:px-8 max-w-6xl mx-auto" style={style}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center text-white" 
          >
            Featured <span style={{ color: theme.primaryColor }}>Projects</span>
          </motion.h2>

          {projects.length === 0 ? (
            <div className="text-center py-12 px-6 rounded-2xl border border-dashed border-white/20 bg-white/5">
              <p className="text-slate-300 font-medium">No projects added yet.</p>
              <p className="text-sm text-slate-400 mt-1">Upload a resume or add projects using the sidebar.</p>
            </div>
          ) : (
            <div className="space-y-24">
              {projects.map((project: any, idx: number) => (
                <div key={idx} className="space-y-8 rounded-3xl p-6 md:p-8 bg-black/40 border border-white/10 backdrop-blur-xl">
                  {/* Banner / Title Header */}
                  {project.banner ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="w-full h-[280px] md:h-[360px] rounded-2xl overflow-hidden relative group shadow-2xl"
                      style={{ border: `1px solid ${theme.primaryColor}50` }}
                    >
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
                      <img src={project.banner} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute bottom-0 left-0 p-6 md:p-8 z-20 w-full bg-gradient-to-t from-black via-black/80 to-transparent">
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{project.title}</h3>
                        <div className="flex flex-wrap gap-2">
                          {(project.techStack || []).map((tech: string, i: number) => (
                            <span key={i} className="px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md bg-white/15 border border-white/20 text-white">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="space-y-3">
                      <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                      <div className="flex flex-wrap gap-2">
                        {(project.techStack || []).map((tech: string, i: number) => (
                          <span key={i} className="px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md bg-white/15 border border-white/20 text-white">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                    <div className="md:col-span-2 space-y-4">
                      {project.description && (
                        <p className="text-slate-200 leading-relaxed text-base">{project.description}</p>
                      )}

                      {Array.isArray(project.features) && project.features.length > 0 && (
                        <div className="space-y-2 pt-2">
                          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Key Highlights</h4>
                          <ul className="space-y-2">
                            {project.features.map((feature: string, i: number) => (
                              <li key={i} className="flex items-start gap-2 text-slate-200 text-sm">
                                <CheckCircle2 className="size-4 shrink-0 mt-0.5" style={{ color: theme.primaryColor }} />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-3">
                      {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
                        <a 
                          href={project.liveDemoUrl} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl font-semibold text-white transition-colors hover:brightness-110 shadow-lg text-sm" 
                          style={{ backgroundColor: theme.primaryColor }}
                        >
                          <ExternalLink className="size-4" /> Live Demo
                        </a>
                      )}
                      {project.githubUrl && project.githubUrl !== '#' && (
                        <a 
                          href={project.githubUrl} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl font-semibold border transition-colors hover:bg-white/10 text-sm" 
                          style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}
                        >
                          <ExternalLink className="size-4" /> View Source
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      );
    }
    case 'Skills': {
      const skills = Array.isArray(section.content?.skills) ? section.content.skills : [];
      return (
        <section className="py-20 px-8 max-w-4xl mx-auto" style={style}>
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-4 text-white">
            <span style={{ color: theme.primaryColor }}>02.</span> Skills & Technologies
            <div className="flex-1 h-[1px] bg-white/20 ml-4" />
          </h2>
          {skills.length === 0 ? (
            <p className="text-slate-400">No skills added yet.</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {skills.map((skill: string, idx: number) => (
                <span key={idx} className="px-4 py-2 rounded-xl text-sm font-semibold bg-white/10 border border-white/15 text-white">
                  {skill}
                </span>
              ))}
            </div>
          )}
        </section>
      );
    }
    case 'Experience': {
      const experiences = Array.isArray(section.content?.experiences) ? section.content.experiences : [];
      return (
        <section className="py-20 px-8 max-w-4xl mx-auto" style={style}>
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-4 text-white">
            <span style={{ color: theme.primaryColor }}>03.</span> Experience
            <div className="flex-1 h-[1px] bg-white/20 ml-4" />
          </h2>
          {experiences.length === 0 ? (
            <p className="text-slate-400">No experience records added yet.</p>
          ) : (
            <div className="space-y-8">
              {experiences.map((exp: any, idx: number) => (
                <div key={idx} className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-slate-300">{exp.duration}</span>
                  </div>
                  {exp.company && <p className="text-sm font-semibold" style={{ color: theme.primaryColor }}>{exp.company}</p>}
                  {exp.description && <p className="text-sm text-slate-200 leading-relaxed">{exp.description}</p>}
                </div>
              ))}
            </div>
          )}
        </section>
      );
    }
    case 'Custom':
      return (
        <section className="py-20 px-8 max-w-4xl mx-auto" style={style}>
          <h2 className="text-3xl font-bold mb-8 text-white" style={{ color: theme.primaryColor }}>
            {section.content?.title || 'Custom Section'}
          </h2>
          <p className="text-slate-200 leading-relaxed">
            {section.content?.body || 'Custom content body.'}
          </p>
        </section>
      );
    default:
      return (
        <section className="py-20 px-8 text-center border border-dashed border-white/20 m-4 rounded-xl">
          <p className="text-slate-300">Placeholder for {section.type}</p>
        </section>
      );
  }
};

export function BuilderPreview() {
  const { portfolio } = usePortfolioStore();

  if (!portfolio) {
    return <div className="flex-1 flex items-center justify-center text-slate-200 font-semibold">Loading Preview...</div>;
  }

  return (
    <div className="flex-1 bg-black/60 overflow-y-auto custom-scrollbar p-4 md:p-8 relative">
      <div 
        className={`w-full max-w-5xl mx-auto min-h-full rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 ease-in-out relative border border-white/20 text-slate-100 ${getPresetClasses(portfolio.theme.preset)}`}
        style={{ 
          backgroundColor: portfolio.theme.backgroundColor || '#07070e',
          color: '#f8fafc'
        }}
      >
        {portfolio.theme.preset === 'Space' && (
          <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-black to-black" />
        )}
        
        {portfolio.sections.map((section) => (
          <SectionRenderer key={section.id} section={section} theme={portfolio.theme} />
        ))}
      </div>
      
      {/* AI Chatbot Widget Overlay */}
      {portfolio._id && <ChatWidget portfolioId={portfolio._id} theme={portfolio.theme} />}
    </div>
  );
}

// Helper to return global preset CSS classes for container
function getPresetClasses(preset: string) {
  switch (preset) {
    case 'Cyberpunk':
      return 'drop-shadow-[0_0_20px_rgba(255,0,255,0.3)] shadow-[0_0_30px_#f0f_inset] font-bold tracking-wider';
    case 'Glassmorphism':
      return 'backdrop-blur-xl bg-white/5 border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]';
    case 'Minimal':
    case 'Corporate':
      return 'shadow-sm border-gray-800 bg-slate-950';
    case 'Luxury':
      return 'border border-amber-500/30 shadow-[0_0_40px_rgba(212,175,55,0.1)]';
    case 'Gaming':
      return 'shadow-[0_0_30px_rgba(16,185,129,0.2)] border-emerald-500/20';
    default:
      return '';
  }
}
