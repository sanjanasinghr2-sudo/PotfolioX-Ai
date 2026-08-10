import { usePortfolioStore } from '@/store/portfolioStore';
import type { IPortfolioSection } from '../api/portfolio.api';
import { motion } from 'framer-motion';
import { ExternalLink, Layers, CheckCircle2, Eye } from 'lucide-react';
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
    case 'Projects':
      // Mock data if content is empty
      const projects = section.content?.projects || [
        {
          title: 'E-Commerce AI Platform',
          banner: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
          techStack: ['React', 'Node.js', 'MongoDB', 'Redis', 'TensorFlow'],
          features: ['Real-time recommendation engine', 'Sub-50ms search latency', 'Automated inventory forecasting'],
          githubUrl: '#',
          liveDemoUrl: '#',
          gallery: [
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80'
          ]
        }
      ];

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

          <div className="space-y-32">
            {projects.map((project: any, idx: number) => (
              <div key={idx} className="space-y-12">
                {/* Banner */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden relative group shadow-2xl"
                  style={{ border: `1px solid ${theme.primaryColor}50` }}
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
                  <img src={project.banner} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute bottom-0 left-0 p-8 md:p-12 z-20 w-full bg-gradient-to-t from-black via-black/80 to-transparent">
                    <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">{project.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {(project.techStack || []).map((tech: string, i: number) => (
                        <span key={i} className="px-3 py-1 rounded-full text-sm font-medium backdrop-blur-md bg-white/15 border border-white/20 text-white">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Features & Links */}
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:col-span-1 space-y-8"
                  >
                    <div className="space-y-4">
                      <h4 className="text-xl font-bold flex items-center gap-2 text-white">
                        <Layers className="size-5" style={{ color: theme.primaryColor }} /> Key Features
                      </h4>
                      <ul className="space-y-3">
                        {(project.features || ['Interactive UI Components', 'Scalable Performance Architecture']).map((feature: string, i: number) => (
                          <li key={i} className="flex items-start gap-2 text-slate-200">
                            <CheckCircle2 className="size-5 shrink-0 mt-0.5" style={{ color: theme.primaryColor }} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-3">
                      <a href={project.liveDemoUrl || '#'} className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-white transition-colors hover:brightness-110 shadow-lg" style={{ backgroundColor: theme.primaryColor }}>
                        <ExternalLink className="size-4" /> Live Demo
                      </a>
                      <a href={project.githubUrl || '#'} className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold border transition-colors hover:bg-white/10" style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}>
                        <ExternalLink className="size-4" /> View Source
                      </a>
                    </div>
                  </motion.div>

                  {/* Architecture & Gallery */}
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:col-span-2 space-y-6"
                  >
                    <h4 className="text-xl font-bold text-white">Architecture & Gallery</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {(project.gallery || [project.banner]).map((img: string, i: number) => (
                        <div key={i} className="rounded-xl overflow-hidden h-48 border border-white/20 group cursor-pointer relative">
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10 backdrop-blur-sm">
                            <Eye className="size-6 text-white" />
                          </div>
                          <img src={img} alt="Gallery" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                        </div>
                      ))}
                      {/* Architecture Mock */}
                      <div className="rounded-xl overflow-hidden h-48 border border-white/20 relative bg-gradient-to-br from-slate-900 to-black p-4 flex items-center justify-center group">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent pointer-events-none" />
                        <div className="text-center">
                          <Layers className="size-12 mx-auto mb-2 text-indigo-400 opacity-60 group-hover:opacity-100 transition-opacity group-hover:scale-110 duration-300" />
                          <p className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">System Architecture View</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </section>
      );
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
