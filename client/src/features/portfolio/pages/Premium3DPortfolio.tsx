import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  ScrollControls, 
  Scroll, 
  Stars, 
  Float,
  PresentationControls,
  ContactShadows,
  Environment,
  useCursor
} from '@react-three/drei';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/portfolioStore';
import { Sparkles, ExternalLink, Globe, Mail } from 'lucide-react';

// Abstract Floating Laptop Representation
function AbstractLaptop({ position = [0, 0, 0], primaryColor = '#6366f1' }: { position?: [number, number, number]; primaryColor?: string }) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = Math.sin(t / 4) / 4;
      group.current.rotation.z = Math.sin(t / 4) / 4;
      group.current.position.y = Math.sin(t / 1.5) / 10 + position[1];
    }
  });

  return (
    <group ref={group} position={position} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      {/* Screen frame */}
      <mesh position={[0, 0.5, -1]} rotation={[-0.2, 0, 0]}>
        <boxGeometry args={[3.2, 2.1, 0.1]} />
        <meshStandardMaterial color="#1a1a24" metalness={0.9} roughness={0.2} />
        {/* Glowing Screen inner */}
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[3, 1.9]} />
          <meshBasicMaterial color={hovered ? '#38bdf8' : primaryColor} toneMapped={false} />
        </mesh>
      </mesh>
      {/* Base */}
      <mesh position={[0, -0.5, 0]} rotation={[-0.1, 0, 0]}>
        <boxGeometry args={[3.2, 0.2, 2.6]} />
        <meshStandardMaterial color="#2d2d3a" metalness={0.95} roughness={0.1} />
        {/* Keyboard glow */}
        <mesh position={[0, 0.11, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.7, 1.4]} />
          <meshBasicMaterial color={primaryColor} opacity={0.4} transparent />
        </mesh>
      </mesh>
    </group>
  );
}

// Skill Orbs generated dynamically from portfolio skills
function SkillSprite({ text, color, position }: { text: string; color: string; position: [number, number, number] }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = 'rgba(7, 10, 20, 0.85)';
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(4, 4, 248, 56, 28);
      } else {
        ctx.rect(4, 4, 248, 56);
      }
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = color;
      ctx.stroke();

      // Dot
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(28, 32, 6, 0, Math.PI * 2);
      ctx.fill();

      // Text label
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 44, 32);
    }
    return new THREE.CanvasTexture(canvas);
  }, [text, color]);

  return (
    <sprite position={[position[0], position[1] - 0.7, position[2]]} scale={[2.2, 0.55, 1]}>
      <spriteMaterial map={texture} transparent depthWrite={false} />
    </sprite>
  );
}

function SkillOrbs({ skills = [] }: { skills: string[]; primaryColor?: string }) {
  const defaultSkills = skills.length > 0 ? skills : ['React.js', 'Three.js', 'Node.js', 'TypeScript', 'Python', 'Tailwind CSS'];
  
  const orbColors = ['#f43f5e', '#10b981', '#a855f7', '#0ea5e9', '#eab308', '#ec4899', '#6366f1'];
  
  const positions: [number, number, number][] = [
    [-4, 2, -2],
    [4, 1.5, -3],
    [-3.5, -1.5, -1],
    [3.5, -1.8, -2],
    [-2, 3, -4],
    [2, 3.2, -3.5],
    [0, -2.5, -2],
  ];

  return (
    <group>
      {defaultSkills.slice(0, 7).map((skill, i) => {
        const color = orbColors[i % orbColors.length];
        const pos = positions[i % positions.length];
        return (
          <Float key={i} speed={2.5 + (i % 3) * 0.5} rotationIntensity={2} floatIntensity={3} position={pos}>
            <mesh>
              <icosahedronGeometry args={[0.55, 1]} />
              <meshStandardMaterial color={color} wireframe emissive={color} emissiveIntensity={0.6} />
            </mesh>
            <SkillSprite text={skill} color={color} position={[0, 0, 0]} />
          </Float>
        );
      })}
    </group>
  );
}

// Rotating Wireframe Earth
function RotatingEarth({ primaryColor = '#6366f1' }: { primaryColor?: string }) {
  const earthRef = useRef<THREE.Mesh>(null);
  
  useFrame(() => {
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.003;
      earthRef.current.rotation.x += 0.001;
    }
  });

  return (
    <mesh ref={earthRef} position={[0, -5, -6]}>
      <sphereGeometry args={[3.2, 32, 32]} />
      <meshStandardMaterial color={primaryColor} wireframe transparent opacity={0.25} />
    </mesh>
  );
}

// Dynamic HTML Overlay Content
function HTMLContent() {
  const { portfolio } = usePortfolioStore();
  const theme = portfolio?.theme || { primaryColor: '#6366f1', preset: 'Cyberpunk' };
  const primaryColor = theme.primaryColor || '#6366f1';

  const heroSection = portfolio?.sections.find((s: any) => s.type === 'Hero')?.content;
  const aboutSection = portfolio?.sections.find((s: any) => s.type === 'About')?.content;
  const skillsSection = portfolio?.sections.find((s: any) => s.type === 'Skills')?.content;
  const expSection = portfolio?.sections.find((s: any) => s.type === 'Experience')?.content;
  const projectsSection = portfolio?.sections.find((s: any) => s.type === 'Projects')?.content;
  const contactSection = portfolio?.sections.find((s: any) => s.type === 'Contact')?.content;

  const skillsList: string[] = skillsSection?.skills || ['React', 'TypeScript', 'Node.js', 'Three.js', 'Python', 'TailwindCSS', 'Docker', 'MongoDB'];
  
  const experiences = expSection?.experiences || [
    { role: 'Lead Software Engineer', company: 'Tech Innovation Labs', duration: '2022 - Present', description: 'Engineered high-performance web applications, 3D WebGL visualizations, and distributed cloud services.' },
    { role: 'Full Stack Developer', company: 'Apex Digital Solutions', duration: '2020 - 2022', description: 'Built RESTful & GraphQL microservices with React & Node.js, boosting throughput by 45%.' },
    { role: 'Frontend Engineer', company: 'Creative Web Studio', duration: '2018 - 2020', description: 'Designed responsive user interfaces and interactive web apps using modern JavaScript frameworks.' }
  ];

  const projects = projectsSection?.projects || [
    {
      title: 'Aetherial 3D Engine',
      description: 'Interactive 3D WebGL data visualization platform with real-time analytics.',
      techStack: ['Three.js', 'React', 'TypeScript', 'WebGL'],
      banner: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
      githubUrl: 'https://github.com',
      liveDemoUrl: 'https://demo.com'
    },
    {
      title: 'Neural AI Code Studio',
      description: 'Intelligent pair-programming assistant powered by generative AI & vector RAG search.',
      techStack: ['React', 'Python', 'FastAPI', 'TailwindCSS'],
      banner: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      githubUrl: 'https://github.com',
      liveDemoUrl: 'https://demo.com'
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="w-full h-screen flex flex-col items-center justify-center pointer-events-none px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-sm font-medium mb-6 backdrop-blur-md">
          <Sparkles className="size-4 animate-spin" />
          <span>Interactive 3D Resume Portfolio</span>
        </div>
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black text-white mb-4 tracking-tight drop-shadow-[0_0_35px_rgba(99,102,241,0.5)]">
          {heroSection?.title || 'CREATIVE DEVELOPER'}
        </h1>
        <p className="text-xl sm:text-2xl text-indigo-200/80 max-w-2xl font-light mb-8">
          {heroSection?.subtitle || 'Full Stack Engineer & 3D Interactive Web Developer'}
        </p>
        <div className="flex items-center gap-3 text-xs text-slate-400 animate-bounce">
          <span>Scroll down to navigate the 3D space</span>
          <span>↓</span>
        </div>
      </div>

      {/* About Section */}
      <div className="w-full h-screen flex items-center justify-start px-6 sm:px-12 md:px-32">
        <div className="glass-card p-8 sm:p-10 rounded-3xl max-w-xl border border-white/20 backdrop-blur-2xl bg-black/60 shadow-2xl space-y-6 pointer-events-auto">
          <div className="flex items-center gap-3">
            <div className="w-3 h-8 rounded-full" style={{ backgroundColor: primaryColor }} />
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">About Me</h2>
          </div>
          <p className="text-slate-200 leading-relaxed text-base sm:text-lg">
            {aboutSection?.description || 'I engineer digital experiences that bridge the gap between design and robust technology. Passionate about WebGL 3D graphics, responsive architecture, and AI-driven interactive products.'}
          </p>

          <div className="pt-4 border-t border-white/10">
            <h3 className="text-sm font-semibold text-indigo-300 uppercase tracking-wider mb-3">Extracted Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {skillsList.map((skill, idx) => (
                <span key={idx} className="px-3 py-1 rounded-lg text-xs font-semibold bg-white/10 border border-white/15 text-white">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Animated Timeline Section */}
      <div className="w-full min-h-screen flex items-center justify-end px-6 sm:px-12 md:px-32 py-20 relative overflow-hidden">
        <div className="w-[2px] h-[80%] bg-gradient-to-b from-transparent via-indigo-500 to-transparent absolute right-1/2 md:right-32 translate-x-1/2 md:translate-x-0" />
        <div className="max-w-xl space-y-8 pr-4 sm:pr-8 pointer-events-auto">
          <div className="flex items-center justify-end gap-3 mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white text-right">Work History</h2>
            <div className="w-3 h-8 rounded-full" style={{ backgroundColor: primaryColor }} />
          </div>
          
          {experiences.map((exp: any, idx: number) => (
            <div key={idx} className="relative group">
              <div className="absolute right-[-27px] sm:right-[-41px] top-3 w-4 h-4 rounded-full shadow-[0_0_15px_#6366f1] group-hover:scale-150 transition-transform" style={{ backgroundColor: primaryColor }} />
              <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 backdrop-blur-xl bg-black/50 hover:bg-white/10 transition-colors text-right space-y-2">
                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                <div className="flex items-center justify-end gap-2 text-sm" style={{ color: primaryColor }}>
                  <span className="font-semibold">{exp.company}</span>
                  <span>•</span>
                  <span className="text-slate-300">{exp.duration}</span>
                </div>
                <p className="text-slate-200 text-sm leading-relaxed">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Projects Section */}
      <div className="w-full min-h-screen flex flex-col items-center justify-center px-6 sm:px-12 md:px-24 py-24">
        <div className="text-center max-w-2xl mb-16 space-y-3">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured <span style={{ color: primaryColor }}>Projects</span>
          </h2>
          <p className="text-slate-300 text-base">Key projects extracted and structured into 3D showcase cards</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full pointer-events-auto">
          {projects.map((proj: any, idx: number) => (
            <div key={idx} className="glass-card rounded-3xl border border-white/15 overflow-hidden backdrop-blur-xl bg-black/60 group hover:border-indigo-500/50 transition-all shadow-2xl flex flex-col">
              <div className="h-52 w-full relative overflow-hidden">
                <img src={proj.banner} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <h3 className="text-2xl font-bold text-white">{proj.title}</h3>
                </div>
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <p className="text-slate-200 text-sm leading-relaxed">{proj.description}</p>
                
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {(proj.techStack || ['React', 'TypeScript']).map((tech: string, i: number) => (
                      <span key={i} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/20 border border-indigo-500/30 text-indigo-300">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2">
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors">
                        <Globe className="size-3.5" /> Source
                      </a>
                    )}
                    {proj.liveDemoUrl && (
                      <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white transition-transform hover:scale-105 shadow-md" style={{ backgroundColor: primaryColor }}>
                        <ExternalLink className="size-3.5" /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div className="w-full min-h-screen flex flex-col items-center justify-center px-6 text-center pb-64 pt-20">
        <div className="glass-card p-10 sm:p-14 rounded-3xl max-w-lg w-full border border-white/20 backdrop-blur-2xl bg-black/70 shadow-2xl space-y-6 pointer-events-auto mb-24">
          <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-white shadow-xl" style={{ backgroundColor: primaryColor }}>
            <Mail className="size-8" />
          </div>
          <h2 className="text-4xl font-extrabold text-white">Let's Connect</h2>
          <p className="text-slate-200 text-base">
            Interested in collaborating or discussing technical roles? Reach out directly via email.
          </p>
          <a
            href={`mailto:${contactSection?.email || 'sanjanasinghr2@gmail.com'}`}
            className="inline-flex items-center gap-2 px-8 py-4 text-white font-bold rounded-2xl text-lg hover:scale-105 transition-transform shadow-xl"
            style={{ backgroundColor: primaryColor }}
          >
            <Mail className="size-5" /> Send Message
          </a>
        </div>
      </div>
    </div>
  );
}

export function Premium3DPortfolio({ isEmbedded = false }: { isEmbedded?: boolean }) {
  const { portfolio } = usePortfolioStore();
  const theme = portfolio?.theme || { primaryColor: '#6366f1', preset: 'Cyberpunk' };
  const primaryColor = theme.primaryColor || '#6366f1';
  
  const skillsSection = portfolio?.sections.find((s: any) => s.type === 'Skills')?.content;
  const skillsList: string[] = skillsSection?.skills || ['React.js', 'Three.js', 'Node.js', 'TypeScript', 'Python', 'Tailwind CSS'];

  return (
    <div className={`w-full h-full bg-black overflow-hidden font-sans relative ${isEmbedded ? '' : 'w-screen h-screen'}`}>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]}>
        {/* Lighting setup */}
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={5} color={primaryColor} />
        <pointLight position={[10, -10, -10]} intensity={5} color="#38bdf8" />
        
        <Environment preset="city" />
        
        {/* Galaxy stars */}
        <Stars radius={100} depth={50} count={6000} factor={4} saturation={0} fade speed={1} />

        {/* Scroll Controlled Scene */}
        <ScrollControls pages={6.5} damping={0.1}>
          <PresentationControls 
            global 
            snap={4} 
            rotation={[0, 0.3, 0]} 
            polar={[-Math.PI / 3, Math.PI / 3]} 
            azimuth={[-Math.PI / 1.4, Math.PI / 2]}
          >
            <Scroll>
              <AbstractLaptop position={[0, -0.5, 0]} primaryColor={primaryColor} />
              <SkillOrbs skills={skillsList} primaryColor={primaryColor} />
              <RotatingEarth primaryColor={primaryColor} />
            </Scroll>
            
            <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2} far={4} />
          </PresentationControls>

          {/* Dynamic HTML Content */}
          <Scroll html style={{ width: '100%', height: '100%' }}>
            <HTMLContent />
          </Scroll>
        </ScrollControls>
      </Canvas>
    </div>
  );
}
