import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks';
import { ROUTES, APP_NAME } from '@/constants';
import { Button } from '@/components/ui/button';
import {
  Sparkles,
  ArrowRight,
  Cpu,
  Layers,
  Globe,
  Bot,
  FileCheck,
  Zap,
  ChevronDown,
  Laptop,
  Check,
  FileText,
  Activity,
  Award,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Music,
  Code2,
  Search,
  QrCode,
  Sliders,
  Paintbrush,
  ShieldCheck,
  RefreshCw,
  X,
  Edit3,
  Sparkle,
  BarChart3,
  Flame,
  Menu,
} from 'lucide-react';

// ==========================================
// 1. DATA & CONTENT CONSTANTS
// ==========================================

const featuresList = [
  {
    icon: FileText,
    title: 'AI Resume Parser',
    description: 'Instant multi-format parsing (PDF, DOCX, TXT) that structures skills, experience, and education with high accuracy.',
    color: 'from-blue-500/20 to-indigo-500/20',
    border: 'border-blue-500/30',
    accent: 'text-blue-400',
  },
  {
    icon: Sparkles,
    title: 'AI Content Generator',
    description: 'Refines rough draft bullet points into high-impact, metrics-driven professional accomplishment statements.',
    color: 'from-purple-500/20 to-pink-500/20',
    border: 'border-purple-500/30',
    accent: 'text-purple-400',
  },
  {
    icon: FileCheck,
    title: 'ATS Analyzer',
    description: 'Real-time keyword coverage, formatting audit, and recruiter readability scoring to pass automated filters.',
    color: 'from-emerald-500/20 to-teal-500/20',
    border: 'border-emerald-500/30',
    accent: 'text-emerald-400',
  },
  {
    icon: Layers,
    title: '3D Portfolio Generator',
    description: 'Translates parsed career data into hardware-accelerated 60 FPS Three.js WebGL scenes automatically.',
    color: 'from-sky-500/20 to-cyan-500/20',
    border: 'border-sky-500/30',
    accent: 'text-sky-400',
  },
  {
    icon: Sliders,
    title: 'Visual Portfolio Editor',
    description: 'Live split-screen builder with instant theme switching, section re-ordering, and responsive preview.',
    color: 'from-amber-500/20 to-orange-500/20',
    border: 'border-amber-500/30',
    accent: 'text-amber-400',
  },
  {
    icon: Paintbrush,
    title: 'AI Design Assistant',
    description: 'Tailors color palettes, orbital particle densities, and typography presets to match your engineering domain.',
    color: 'from-rose-500/20 to-red-500/20',
    border: 'border-rose-500/30',
    accent: 'text-rose-400',
  },
  {
    icon: Bot,
    title: 'RAG Portfolio Chatbot',
    description: 'Interactive AI assistant embedded directly in your portfolio answering recruiter questions 24/7.',
    color: 'from-indigo-500/20 to-purple-500/20',
    border: 'border-indigo-500/30',
    accent: 'text-indigo-400',
  },
  {
    icon: Laptop,
    title: 'Project Showcase',
    description: 'Deep-dive cards featuring live demo links, repository source code, architecture breakdowns, and tech stacks.',
    color: 'from-cyan-500/20 to-blue-500/20',
    border: 'border-cyan-500/30',
    accent: 'text-cyan-400',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description: 'Track visitor counts, time-on-site, peak engagement hours, and recruiter click-through metrics.',
    color: 'from-emerald-500/20 to-green-500/20',
    border: 'border-emerald-500/30',
    accent: 'text-emerald-400',
  },
  {
    icon: Search,
    title: 'SEO',
    description: 'Optimized OpenGraph meta tags, social share previews, dynamic JSON-LD schemas, and sub-second load times.',
    color: 'from-yellow-500/20 to-amber-500/20',
    border: 'border-yellow-500/30',
    accent: 'text-yellow-400',
  },
  {
    icon: Globe,
    title: 'Custom Domain',
    description: 'Point your personal domain (yourname.dev) with automatic SSL provisioning and global edge CDN caching.',
    color: 'from-violet-500/20 to-fuchsia-500/20',
    border: 'border-violet-500/30',
    accent: 'text-violet-400',
  },
  {
    icon: QrCode,
    title: 'QR Code',
    description: 'Generate high-resolution custom branded QR codes for business cards, resumes, and in-person conferences.',
    color: 'from-sky-500/20 to-indigo-500/20',
    border: 'border-sky-500/30',
    accent: 'text-sky-400',
  },
];

const environmentsList = [
  { id: 'cyberpunk', name: 'Cyberpunk', color: '#0ea5e9', vibe: 'Neon glow, cyber grid, high contrast', bg: 'from-sky-950/50 via-cyan-950/30 to-black' },
  { id: 'space', name: 'Space', color: '#6366f1', vibe: 'Celestial stars, orbital planets, deep indigo', bg: 'from-indigo-950/50 via-purple-950/30 to-black' },
  { id: 'gaming', name: 'Gaming', color: '#ef4444', vibe: 'Arcade HUD, pixel particle emitters, bold red', bg: 'from-red-950/50 via-rose-950/30 to-black' },
  { id: 'developer', name: 'Developer', color: '#10b981', vibe: 'Terminal matrix, dark monokai, clean synth', bg: 'from-emerald-950/50 via-slate-950/30 to-black' },
  { id: 'glassmorphism', name: 'Glassmorphism', color: '#a855f7', vibe: 'Multi-layered blur, frosted crystal, violet', bg: 'from-purple-950/50 via-fuchsia-950/30 to-black' },
  { id: 'luxury', name: 'Luxury', color: '#eab308', vibe: 'Metallic gold brass, editorial serif, prestige', bg: 'from-amber-950/50 via-yellow-950/30 to-black' },
  { id: 'corporate', name: 'Corporate', color: '#3b82f6', vibe: 'Executive clean, sapphire glass, enterprise', bg: 'from-blue-950/50 via-slate-950/30 to-black' },
  { id: 'minimal', name: 'Minimal', color: '#94a3b8', vibe: 'High-density whitespace, subtle slate wireframe', bg: 'from-slate-900/50 via-zinc-950/30 to-black' },
];

const charactersList = [
  { name: 'Robot', desc: 'Futuristic AI droid hovering with glowing scanner visor' },
  { name: 'Astronaut', desc: 'Space explorer floating in zero-gravity with jetpack particles' },
  { name: 'Wolf Walking', desc: 'Stylized low-poly cybernetic wolf pacing across viewport' },
  { name: 'Cat Running', desc: 'Playful companion dashing along timeline milestone nodes' },
  { name: 'Eagle Flying', desc: 'Graceful soaring bird circling above portfolio projects' },
];

const howItWorksSteps = [
  { step: '01', title: 'Upload Resume', desc: 'Drag and drop your existing PDF, DOCX, or paste resume text.' },
  { step: '02', title: 'AI Analysis', desc: 'Google Gemini AI parses and scores skills, achievements, and keywords.' },
  { step: '03', title: 'Review & Approve', desc: 'Inspect parsed sections. You maintain 100% control before anything publishes.' },
  { step: '04', title: 'Generate 3D Portfolio', desc: 'Three.js procedural WebGL environment renders your interactive world.' },
  { step: '05', title: 'Customize', desc: 'Switch visual presets, re-order project highlights, and fine-tune styling.' },
  { step: '06', title: 'Publish', desc: 'Launch with your unique shareable link, QR code, or custom domain.' },
];

const benefitsList = [
  { title: 'Stand Out From Traditional Resumes', desc: 'Grab hiring manager attention in the first 5 seconds with an interactive 3D WebGL experience.' },
  { title: 'Showcase Projects Visually', desc: 'Present live demos, GitHub repositories, and system architecture in rich visual cards.' },
  { title: 'Save Portfolio Creation Time', desc: 'Go from a flat resume document to a live published portfolio in under 30 seconds.' },
  { title: 'AI-Assisted Content', desc: 'Transform plain job descriptions into quantifiable accomplishments using Google Gemini AI.' },
  { title: 'No Advanced Design Skills Required', desc: 'Professional 3D lighting, shaders, and responsive UI layouts handled for you automatically.' },
  { title: 'Interactive 3D Experience', desc: 'Floating orbital skill nodes, smooth presentation camera controls, and 60 FPS performance.' },
  { title: 'Shareable Portfolio', desc: 'Generate unique links, embeddable widgets, and QR codes ready for LinkedIn, resumes, and email.' },
  { title: 'Recruiter-Friendly Presentation', desc: 'Clear, structured section hierarchy designed specifically for how technical recruiters evaluate talent.' },
];

const faqItems = [
  {
    q: 'What is PortfoliX AI?',
    a: 'PortfoliX AI is an intelligent resume-to-3D portfolio generation platform that uses Google Gemini AI to analyze your resume and instantly generate a customizable, interactive WebGL 3D portfolio website.',
  },
  {
    q: 'How does resume-to-portfolio conversion work?',
    a: 'You upload your PDF/DOCX resume or paste text. Our NLP engine parses your technical skills, work experience, metrics, and projects into structured data, then procedurally generates a 3D WebGL portfolio populated with your real accomplishments.',
  },
  {
    q: 'Can I edit AI-generated information?',
    a: 'Yes, completely! You have total control to accept, edit, reject, or regenerate any AI suggestions before and after portfolio creation.',
  },
  {
    q: 'Does AI automatically publish my portfolio?',
    a: 'No. AI suggestions are never published automatically. You review and approve your information before creating and publishing the final portfolio.',
  },
  {
    q: 'Can I customize the 3D models?',
    a: 'Yes. You can choose from multiple 3D visual presets (Cyberpunk, Space, Gaming, Glassmorphism, Luxury, Minimal), adjust lighting colors, and configure display modules.',
  },
  {
    q: 'Can I disable 3D animations?',
    a: 'Yes. The platform includes full accessibility support with reduced motion modes and standard flat responsive views for low-power devices.',
  },
  {
    q: 'Can I add background music?',
    a: 'Yes! PortfoliX includes an optional audio player widget where you can enable ambient focus music (music is strictly optional and never autoplays without user interaction).',
  },
  {
    q: 'Can I use my own domain?',
    a: 'Yes. Pro and Enterprise plans allow you to link custom domains (e.g. yourname.dev) with free automatic SSL certificate provisioning.',
  },
];

const previewSections = [
  { id: 'about', label: 'About', content: 'Lead Full Stack Engineer with 5+ years specializing in distributed systems, Three.js 3D WebGL, and generative AI platforms.' },
  { id: 'skills', label: 'Skills', content: 'React.js, TypeScript, Three.js, Node.js, Python, FastAPI, Docker, TailwindCSS, MongoDB, Redis, AWS, WebGL' },
  { id: 'experience', label: 'Experience', content: 'Senior Software Engineer @ Tech Innovation Labs (2022 - Present) • Built distributed cloud services boosting throughput by 45%.' },
  { id: 'projects', label: 'Projects', content: 'Portfolio3D Engine • Interactive WebGL portfolio generator with 60 FPS shaders and natural language RAG recruiter chatbot.' },
  { id: 'education', label: 'Education', content: 'B.S. in Computer Science & Engineering • Dean\'s Honor List • GPA 3.9/4.0' },
  { id: 'certifications', label: 'Certifications', content: 'AWS Certified Solutions Architect (2024) • Google Cloud Professional Data Engineer' },
  { id: 'achievements', label: 'Achievements', content: 'Winner of Global AI Hackathon 2024 • Authored 12+ open-source npm packages with 200k+ downloads' },
  { id: 'contact', label: 'Contact', content: 'Email: developer@portfolix.ai • GitHub: @dev-portfolio • LinkedIn: /in/top-developer' },
];

export function LandingPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // Interactive Demo States (Landing page visual demonstrations)
  const [selectedEnv, setSelectedEnv] = useState('cyberpunk');
  const [activePreviewSection, setActivePreviewSection] = useState('about');
  const [demoActionStatus, setDemoActionStatus] = useState<'idle' | 'accepted' | 'edited' | 'rejected'>('idle');
  const [demoText, setDemoText] = useState('Developed a responsive React application using reusable components and modern frontend architecture.');
  const [isDemoPlaying, setIsDemoPlaying] = useState(false);
  const [demoVolume, setDemoVolume] = useState(0.7);
  const [isDemoMuted, setIsDemoMuted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentEnv = environmentsList.find(e => e.id === selectedEnv) || environmentsList[0];

  return (
    <div className="min-h-screen bg-[#06060c] text-white selection:bg-indigo-500 selection:text-white relative overflow-hidden font-sans">
      
      {/* Background Ambient Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[650px] h-[650px] bg-indigo-600/15 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute top-[35%] right-[-10%] w-[700px] h-[700px] bg-sky-600/15 rounded-full blur-[160px]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
      </div>

      {/* ========================================================== */}
      {/* 1. NAVBAR */}
      {/* ========================================================== */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#06060c]/80 backdrop-blur-2xl transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => navigate(ROUTES.HOME)} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-sky-500 to-purple-500 p-[1.5px] shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#080814] rounded-2xl flex items-center justify-center">
                <Sparkles className="size-5 text-indigo-400 group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-white flex items-center gap-1">
                Portfoli<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-400 to-purple-400">X</span>
                <span className="text-xs px-2 py-0.5 rounded-md bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-bold ml-1">AI</span>
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#3d-experience" className="hover:text-white transition-colors">3D Experience</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Button
                onClick={() => navigate(ROUTES.DASHBOARD)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 gap-2 text-sm"
              >
                Dashboard <ArrowRight className="size-4" />
              </Button>
            ) : (
              <>
                <Button
                  variant="ghost"
                  onClick={() => navigate(ROUTES.LOGIN)}
                  className="text-slate-300 hover:text-white hover:bg-white/5 font-medium rounded-xl text-sm"
                >
                  Login
                </Button>
                <Button
                  onClick={() => navigate(ROUTES.REGISTER)}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-xl shadow-indigo-600/30 hover:scale-105 transition-all text-sm gap-2"
                >
                  <Sparkles className="size-4" /> Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="lg:hidden">
            <button
              className="p-2 rounded-md text-slate-300 hover:text-white focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 right-0 bg-[#06060c] border-t border-white/10 shadow-lg">
            <div className="flex flex-col items-center py-4">
              <a href="#home" className="w-full text-center py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                Home
              </a>
              <a href="#features" className="w-full text-center py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="w-full text-center py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                How It Works
              </a>
              <a href="#3d-experience" className="w-full text-center py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                3D Experience
              </a>
              <a href="#pricing" className="w-full text-center py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                Pricing
              </a>
              <a href="#faq" className="w-full text-center py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                FAQ
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ========================================================== */}
      {/* 2. HERO SECTION */}
      {/* ========================================================== */}
      <section id="home" className="relative z-10 pt-16 pb-24 md:pt-24 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 max-w-4xl mx-auto"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs sm:text-sm font-semibold backdrop-blur-xl shadow-inner">
            <Sparkles className="size-4 text-indigo-400 animate-spin" />
            <span>AI-Powered Resume-to-3D Portfolio Generator</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-[1.1]">
            Your Resume.{' '}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-400 to-purple-400 drop-shadow-[0_0_35px_rgba(99,102,241,0.4)]">
              Reimagined in 3D.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Transform your resume into a stunning interactive 3D portfolio powered by AI.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={() => navigate(ROUTES.BUILDER)}
              className="w-full sm:w-auto px-8 py-6 bg-gradient-to-r from-indigo-600 via-sky-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-2xl text-base shadow-2xl shadow-indigo-500/40 hover:scale-105 transition-all gap-3"
            >
              <Sparkles className="size-5" /> Create My 3D Portfolio
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/3d-portfolio')}
              className="w-full sm:w-auto px-8 py-6 border border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-2xl text-base backdrop-blur-xl gap-2 transition-transform hover:scale-105"
            >
              <Laptop className="size-5 text-indigo-400" /> Explore Demo
            </Button>
          </div>

          {/* Visual Transformation Flow Diagram */}
          <div className="pt-10 flex items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400">
            <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white flex items-center gap-2">
              <FileText className="size-4 text-sky-400" />
              <span>RESUME</span>
            </div>
            <ArrowRight className="size-4 text-indigo-400 animate-pulse" />
            <div className="px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 flex items-center gap-2">
              <Cpu className="size-4 text-indigo-400" />
              <span>AI ANALYSIS</span>
            </div>
            <ArrowRight className="size-4 text-indigo-400 animate-pulse" />
            <div className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 flex items-center gap-2">
              <Layers className="size-4 text-purple-400" />
              <span>3D PORTFOLIO</span>
            </div>
          </div>
        </motion.div>

        {/* Hero 3D Visual Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-14 relative max-w-5xl mx-auto"
        >
          <div className="rounded-3xl p-3 bg-gradient-to-b from-indigo-500/30 via-purple-500/20 to-transparent border border-white/20 shadow-[0_0_60px_rgba(99,102,241,0.25)] backdrop-blur-2xl relative overflow-hidden">
            
            {/* Top Bar */}
            <div className="bg-[#0a0a14] rounded-t-2xl px-4 py-3 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="px-6 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-400 font-mono flex items-center gap-2">
                <Globe className="size-3 text-indigo-400" />
                <span>portfolix.ai/preview/alex-developer</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                  60 FPS WEBGL
                </span>
              </div>
            </div>

            {/* Viewport Interior */}
            <div className="bg-gradient-to-b from-[#090916] to-[#040409] p-6 sm:p-10 rounded-b-2xl relative min-h-[420px] flex flex-col justify-between overflow-hidden">
              
              {/* Animated AI Scanning Ray effect */}
              <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-75 shadow-[0_0_20px_#38bdf8] animate-pulse top-1/4 pointer-events-none" />

              {/* Floating Skill Badges */}
              <div className="relative z-10 flex flex-wrap gap-2 justify-center pt-2">
                {['React.js', 'Three.js', 'TypeScript', 'Node.js', 'Python', 'TailwindCSS'].map((tech, i) => (
                  <span key={i} className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white/10 border border-white/15 text-white backdrop-blur-md shadow-lg">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Central Floating Laptop & Developer Preview Card */}
              <div className="relative z-10 my-6 max-w-xl mx-auto p-6 sm:p-8 rounded-3xl bg-black/70 border border-white/20 backdrop-blur-2xl shadow-2xl space-y-4 text-center">
                <div className="flex items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-[2px] shadow-lg">
                    <div className="w-full h-full bg-black rounded-full flex items-center justify-center font-bold text-white text-lg">
                      AM
                    </div>
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl sm:text-2xl font-bold text-white">Alex Morgan</h3>
                    <p className="text-xs text-indigo-300 font-medium">Full Stack & 3D Interactive Engineer</p>
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  Interactive 3D WebGL data visualization platform with real-time analytics, AI assistant integration, and fluid Three.js shaders.
                </p>

                {/* GitHub & LinkedIn Badges */}
                <div className="pt-2 flex items-center justify-center gap-3">
                  <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <Code2 className="size-3.5 text-indigo-400" /> github.com/alex-dev
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <Globe className="size-3.5 text-sky-400" /> linkedin.com/in/alex-dev
                  </span>
                </div>
              </div>

              {/* Bottom Metrics Bar */}
              <div className="hidden sm:flex justify-between items-center relative z-10 pt-2 text-left">
                <div className="p-3 rounded-2xl bg-black/60 border border-emerald-500/30 backdrop-blur-xl flex items-center gap-3">
                  <FileCheck className="size-5 text-emerald-400" />
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">ATS Score</p>
                    <p className="text-sm font-bold text-emerald-400">98 / 100 Quality</p>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-black/60 border border-purple-500/30 backdrop-blur-xl flex items-center gap-3">
                  <Bot className="size-5 text-purple-400" />
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">RAG Chatbot</p>
                    <p className="text-sm font-bold text-purple-300">Active & Ready</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </section>

      {/* ========================================================== */}
      {/* 3. FEATURES SECTION (12 Cards) */}
      {/* ========================================================== */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
            <Zap className="size-3.5 text-indigo-400" />
            <span>CUTTING-EDGE PLATFORM CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Everything You Need To Build A World-Class 3D Presence
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            A complete suite of AI parsing, 3D visualization, content intelligence, and recruiter-focused tooling.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuresList.map((item, idx) => (
            <div
              key={idx}
              className={`glass-card rounded-3xl p-6 border ${item.border} bg-black/40 hover:bg-black/60 transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between space-y-4`}
            >
              <div className="space-y-3">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} border border-white/10 flex items-center justify-center ${item.accent}`}>
                  <item.icon className="size-6" />
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-slate-300 text-xs leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================== */}
      {/* 4. 3D EXPERIENCE SECTION */}
      {/* ========================================================== */}
      <section id="3d-experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold">
            <Layers className="size-3.5 text-purple-400" />
            <span>3D SPATIAL ENVIRONMENTS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            8 Immersive 3D Portfolio Themes
          </h2>
          <p className="text-slate-300 text-base">
            Select any aesthetic to preview the lighting, atmosphere, and visual shader styling in real-time.
          </p>
        </div>

        {/* 8 Environment Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {environmentsList.map((env) => (
            <button
              key={env.id}
              onClick={() => setSelectedEnv(env.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                selectedEnv === env.id
                  ? 'bg-white text-black shadow-xl shadow-white/20 scale-105'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: env.color }} />
              <span>{env.name}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Environment Preview Container */}
        <div className={`rounded-3xl p-8 sm:p-12 bg-gradient-to-br ${currentEnv.bg} border border-white/20 backdrop-blur-2xl shadow-2xl max-w-4xl mx-auto space-y-8`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest" style={{ color: currentEnv.color }}>
                Active Atmosphere
              </span>
              <h3 className="text-3xl font-extrabold text-white mt-1">{currentEnv.name} Environment</h3>
              <p className="text-slate-300 text-sm mt-1">{currentEnv.vibe}</p>
            </div>
            <Button
              onClick={() => navigate(ROUTES.BUILDER)}
              style={{ backgroundColor: currentEnv.color }}
              className="text-white font-bold rounded-xl shadow-lg hover:brightness-110 shrink-0"
            >
              Load In Builder <ArrowRight className="size-4 ml-1" />
            </Button>
          </div>

          {/* Optional 3D Characters Showcase Card */}
          <div className="pt-4 space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Sparkles className="size-4 text-indigo-400" /> Optional Animated 3D Avatars & Companions
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {charactersList.map((char, i) => (
                <div key={i} className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                  <p className="font-bold text-white text-sm">{char.name}</p>
                  <p className="text-xs text-slate-400">{char.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================== */}
      {/* 5. HOW IT WORKS (6 Steps + Review Callout) */}
      {/* ========================================================== */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs font-semibold">
            <Activity className="size-3.5 text-sky-400" />
            <span>STEP-BY-STEP WORKFLOW</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            How PortfoliX AI Works
          </h2>
          <p className="text-slate-300 text-base">
            From raw resume text to live 3D showcase in six seamless steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {howItWorksSteps.map((s, idx) => (
            <div key={idx} className="glass-card rounded-3xl p-8 border border-white/10 bg-black/40 space-y-4 hover:border-indigo-500/40 transition-all">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-sky-400">
                {s.step}
              </div>
              <h3 className="text-xl font-bold text-white">{s.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Critical Guarantee Callout */}
        <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-indigo-950/30 border border-indigo-500/40 backdrop-blur-xl text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 text-indigo-400 font-bold text-sm">
            <ShieldCheck className="size-5" /> You Maintain Complete Ownership
          </div>
          <p className="text-slate-200 text-sm leading-relaxed">
            "AI suggestions are never published automatically. You review, edit, and approve your information before creating the final portfolio."
          </p>
        </div>
      </section>

      {/* ========================================================== */}
      {/* 6. AI CONTENT DEMO (Before/After Interactive Widget) */}
      {/* ========================================================== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto relative z-10">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold">
            <Sparkle className="size-3.5 text-purple-400" />
            <span>AI CONTENT OPTIMIZER DEMO</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            See AI Refinement in Action
          </h2>
          <p className="text-slate-300 text-base">
            Watch how PortfoliX elevates basic bullet points into high-impact accomplishment statements.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/15 bg-black/60 shadow-2xl space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Original Box */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Original Input</span>
              <p className="text-base text-slate-300 font-mono italic">
                "Created a React website."
              </p>
            </div>

            {/* AI Suggestion Box */}
            <div className="p-6 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 space-y-3">
              <span className="text-xs uppercase font-bold text-indigo-300 tracking-wider flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-indigo-400" /> AI Enhanced Suggestion
              </span>
              <p className="text-base text-white font-medium">
                {demoText}
              </p>
            </div>
          </div>

          {/* Interactive Decision Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              onClick={() => setDemoActionStatus('accepted')}
              className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold gap-1.5 px-5"
            >
              <Check className="size-4" /> Accept
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setDemoActionStatus('edited');
                setDemoText('Architected a high-scale React frontend application with sub-50ms render latency.');
              }}
              className="border-white/20 hover:bg-white/10 text-white rounded-xl text-xs font-semibold gap-1.5 px-5"
            >
              <Edit3 className="size-4" /> Edit
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setDemoActionStatus('rejected');
                setDemoText('Created a React website.');
              }}
              className="text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl text-xs font-semibold gap-1.5 px-5"
            >
              <X className="size-4" /> Reject
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setDemoActionStatus('idle');
                setDemoText('Spearheaded the development of a production React SPA with TypeScript and modular state management.');
              }}
              className="border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/10 rounded-xl text-xs font-semibold gap-1.5 px-5"
            >
              <RefreshCw className="size-4" /> Regenerate
            </Button>
          </div>

          {demoActionStatus !== 'idle' && (
            <p className="text-center text-xs text-indigo-300 font-medium">
              Demo state: <span className="uppercase font-bold">{demoActionStatus}</span> (This is an interactive landing page demonstration)
            </p>
          )}
        </div>
      </section>

      {/* ========================================================== */}
      {/* 7. PORTFOLIO PREVIEW SECTION */}
      {/* ========================================================== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10">
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <Laptop className="size-3.5 text-emerald-400" />
            <span>FULL SECTION BREAKDOWN</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Complete Portfolio Architecture
          </h2>
          <p className="text-slate-300 text-base">
            Every section of your career history is organized into dedicated interactive cards.
          </p>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {previewSections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActivePreviewSection(sec.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activePreviewSection === sec.id
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </div>

        {/* Active Mockup Screen */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/20 bg-black/70 shadow-2xl space-y-4 max-w-3xl mx-auto">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-2xl font-bold text-white capitalize">{activePreviewSection} Module</h3>
            <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold">
              Included in Portfolio
            </span>
          </div>
          <p className="text-slate-200 text-base leading-relaxed">
            {previewSections.find(s => s.id === activePreviewSection)?.content}
          </p>
        </div>
      </section>

      {/* ========================================================== */}
      {/* 8. RAG CHATBOT SECTION */}
      {/* ========================================================== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto relative z-10">
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold">
            <Bot className="size-3.5 text-purple-400" />
            <span>RAG-POWERED RECRUITER ASSISTANT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            A 24/7 AI Chatbot Trained On Your Resume
          </h2>
          <p className="text-slate-300 text-base">
            Let recruiters interrogate your skills, projects, and architecture decisions in natural conversation.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-8 sm:p-10 border border-purple-500/30 bg-black/60 shadow-2xl space-y-8">
          {/* Simulated Chat Dialogue */}
          <div className="space-y-4">
            {/* Visitor message */}
            <div className="flex items-start gap-3 justify-end">
              <div className="p-4 rounded-2xl rounded-tr-sm bg-indigo-600 text-white text-sm max-w-md shadow-lg">
                "What projects has this developer built?"
              </div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs shrink-0">
                👤
              </div>
            </div>

            {/* AI Assistant response */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-lg shadow-purple-600/30">
                <Bot className="size-4" />
              </div>
              <div className="p-4 rounded-2xl rounded-tl-sm bg-white/10 border border-white/15 text-slate-200 text-sm max-w-lg shadow-lg space-y-2">
                <p>
                  "This developer has built several high-performance projects, including:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300">
                  <li><strong>PortfoliX AI 3D Engine:</strong> WebGL resume generator with 60 FPS Three.js scenes.</li>
                  <li><strong>CampusCare System:</strong> Automated ticket classification system with real-time priority detection.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* RAG Architectural Flowchart */}
          <div className="pt-6 border-t border-white/10">
            <p className="text-xs uppercase font-bold text-slate-400 text-center tracking-wider mb-4">
              Context-Aware RAG Pipeline
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-bold text-slate-300">
              <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">Portfolio Data</span>
              <span>➔</span>
              <span className="px-3 py-1.5 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300">RAG Vector Index</span>
              <span>➔</span>
              <span className="px-3 py-1.5 rounded-lg bg-sky-500/20 border border-sky-500/30 text-sky-300">Relevant Information</span>
              <span>➔</span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-300">AI Response</span>
            </div>
            <p className="text-center text-xs text-slate-400 mt-4">
              The chatbot uses approved portfolio information only. It never hallucinates outside candidate-verified facts.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================== */}
      {/* 9. MUSIC FEATURE SECTION */}
      {/* ========================================================== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 text-xs font-semibold">
            <Music className="size-3.5 text-pink-400" />
            <span>OPTIONAL SOUNDSCAPE MODULE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Background Atmosphere Music
          </h2>
          <p className="text-slate-300 text-base">
            Optionally enable ambient study & lo-fi tracks to set the mood while visitors explore your portfolio.
          </p>
        </div>

        {/* Demo Music Player Bar */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/20 bg-black/60 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-400 shrink-0">
              <Music className="size-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Lofi Study Chill</h4>
              <p className="text-xs text-slate-400">Ambient AI Focus Track (Demo)</p>
            </div>
          </div>

          {/* Player Controls (Demonstration) */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDemoPlaying(!isDemoPlaying)}
              className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center font-bold shadow-lg hover:scale-105 transition-transform cursor-pointer"
            >
              {isDemoPlaying ? <Pause className="size-5" /> : <Play className="size-5 ml-0.5" />}
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsDemoMuted(!isDemoMuted)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                {isDemoMuted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isDemoMuted ? 0 : demoVolume}
                onChange={(e) => {
                  setIsDemoMuted(false);
                  setDemoVolume(parseFloat(e.target.value));
                }}
                className="w-24 h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-slate-500 mt-4">
          Note: Background audio never autoplays without visitor interaction.
        </p>
      </section>

      {/* ========================================================== */}
      {/* 10. BENEFITS SECTION (8 Pillars) */}
      {/* ========================================================== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
            <Flame className="size-3.5 text-indigo-400" />
            <span>UNFAIR ADVANTAGE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Why Engineers Choose PortfoliX AI
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Built from the ground up to eliminate portfolio procrastination and maximize recruiter conversions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefitsList.map((b, idx) => (
            <div key={idx} className="glass-card rounded-3xl p-6 border border-white/10 bg-black/40 space-y-3 hover:border-indigo-500/40 transition-all">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-sm">
                ✓
              </div>
              <h3 className="font-bold text-white text-base">{b.title}</h3>
              <p className="text-slate-300 text-xs leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================== */}
      {/* 11. PRICING PREVIEW */}
      {/* ========================================================== */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
            <Award className="size-3.5 text-indigo-400" />
            <span>PLANS & PRICING</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-slate-300 text-base">
            Start free. Upgrade when you need unlimited generations and custom domain routing.
          </p>

          {/* Billing Switcher */}
          <div className="pt-4 flex items-center justify-center gap-4">
            <span className={`text-sm font-semibold ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingCycle(b => b === 'monthly' ? 'yearly' : 'monthly')}
              className="w-14 h-8 rounded-full bg-indigo-900/60 border border-indigo-500/40 p-1 flex items-center transition-colors cursor-pointer"
            >
              <div
                className={`w-6 h-6 rounded-full bg-indigo-400 shadow-md transform transition-transform ${
                  billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-sm font-semibold ${billingCycle === 'yearly' ? 'text-white' : 'text-slate-400'}`}>
              Yearly <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {/* FREE */}
          <div className="glass-card rounded-3xl p-8 border border-white/10 bg-black/40 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">FREE</h3>
              <p className="text-slate-400 text-sm">Perfect for generating your first interactive 3D resume.</p>
              <div className="text-4xl font-black text-white">$0 <span className="text-sm font-normal text-slate-400">/ forever</span></div>
              
              <ul className="space-y-3 pt-4 border-t border-white/10 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Check className="size-4 text-emerald-400" /> 1 Live 3D Portfolio</li>
                <li className="flex items-center gap-2"><Check className="size-4 text-emerald-400" /> AI Resume Parser Engine</li>
                <li className="flex items-center gap-2"><Check className="size-4 text-emerald-400" /> Real-Time ATS Score Analyzer</li>
                <li className="flex items-center gap-2"><Check className="size-4 text-emerald-400" /> Standard Theme Presets</li>
              </ul>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate(ROUTES.REGISTER)}
              className="w-full py-6 rounded-2xl border-white/20 hover:bg-white/10 text-white font-bold"
            >
              Get Started Free
            </Button>
          </div>

          {/* PRO */}
          <div className="glass-card rounded-3xl p-8 border-2 border-indigo-500 bg-gradient-to-b from-indigo-950/40 via-black to-black shadow-[0_0_50px_rgba(99,102,241,0.3)] flex flex-col justify-between space-y-8 relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-extrabold shadow-lg">
              MOST POPULAR
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">PRO</h3>
              <p className="text-slate-400 text-sm">For engineers serious about standing out to top recruiters.</p>
              <div className="text-4xl font-black text-white">
                ${billingCycle === 'monthly' ? '12' : '9.60'} <span className="text-sm font-normal text-slate-400">/ month</span>
              </div>
              
              <ul className="space-y-3 pt-4 border-t border-white/10 text-sm text-slate-200">
                <li className="flex items-center gap-2"><Check className="size-4 text-indigo-400" /> Unlimited 3D Portfolio Generations</li>
                <li className="flex items-center gap-2"><Check className="size-4 text-indigo-400" /> 24/7 AI Recruiter Chatbot</li>
                <li className="flex items-center gap-2"><Check className="size-4 text-indigo-400" /> All 8 Visual Environment Themes</li>
                <li className="flex items-center gap-2"><Check className="size-4 text-indigo-400" /> Full ATS Insights & Missing Keywords</li>
                <li className="flex items-center gap-2"><Check className="size-4 text-indigo-400" /> Shareable Link & High-Res QR Code</li>
              </ul>
            </div>
            <Button
              onClick={() => navigate(ROUTES.BUILDER)}
              className="w-full py-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold shadow-xl shadow-indigo-600/30"
            >
              Start Free Trial
            </Button>
          </div>

          {/* ENTERPRISE */}
          <div className="glass-card rounded-3xl p-8 border border-white/10 bg-black/40 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">ENTERPRISE</h3>
              <p className="text-slate-400 text-sm">Custom domains, team portfolios, and priority AI quotas.</p>
              <div className="text-4xl font-black text-white">$49 <span className="text-sm font-normal text-slate-400">/ month</span></div>
              
              <ul className="space-y-3 pt-4 border-t border-white/10 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Check className="size-4 text-purple-400" /> Custom Domain Support (yourname.dev)</li>
                <li className="flex items-center gap-2"><Check className="size-4 text-purple-400" /> Dedicated Gemini API Processing</li>
                <li className="flex items-center gap-2"><Check className="size-4 text-purple-400" /> Team / Candidate Management</li>
                <li className="flex items-center gap-2"><Check className="size-4 text-purple-400" /> 24/7 Priority Support</li>
              </ul>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate(ROUTES.BUILDER)}
              className="w-full py-6 rounded-2xl border-white/20 hover:bg-white/10 text-white font-bold"
            >
              Contact Team
            </Button>
          </div>
        </div>
      </section>

      {/* ========================================================== */}
      {/* 12. FAQ SECTION */}
      {/* ========================================================== */}
      <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10">
        <div className="text-center space-y-4 mb-14">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-300 text-base">
            Everything you need to know about PortfoliX AI, 3D portfolios, and ATS scoring.
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="glass-card rounded-2xl border border-white/10 bg-black/50 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left font-bold text-white flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-base sm:text-lg">{faq.q}</span>
                  <ChevronDown
                    className={`size-5 text-indigo-400 shrink-0 transform transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-white/5 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================== */}
      {/* 13. FINAL CTA */}
      {/* ========================================================== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="rounded-3xl p-10 sm:p-16 bg-gradient-to-r from-indigo-900 via-purple-900 to-sky-900 border border-indigo-400/40 shadow-2xl text-center space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
          
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight max-w-2xl mx-auto">
            Your Resume Is Static.<br />
            Your Portfolio Doesn't Have To Be.
          </h2>
          <p className="text-slate-200 text-base sm:text-lg max-w-xl mx-auto">
            Create an interactive 3D portfolio that shows recruiters what you can build.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={() => navigate(ROUTES.BUILDER)}
              className="px-10 py-6 bg-white hover:bg-slate-100 text-black font-extrabold rounded-2xl text-base shadow-2xl hover:scale-105 transition-all gap-2"
            >
              <Sparkles className="size-5 text-indigo-600" /> Create My 3D Portfolio
            </Button>
          </div>
        </div>
      </section>

      {/* ========================================================== */}
      {/* 14. FOOTER */}
      {/* ========================================================== */}
      <footer className="border-t border-white/10 bg-black/80 backdrop-blur-2xl py-14 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold">
                <Sparkles className="size-4" />
              </div>
              <span className="font-extrabold text-white text-lg tracking-tight">
                {APP_NAME}
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              AI-powered Resume-to-3D WebGL Portfolio Generator. Transform your static CV into an interactive digital universe that recruiters remember.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 pt-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Systems Operational</span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider">Product</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#features" className="hover:text-white transition-colors">AI Resume Parser</a></li>
              <li><a href="#3d-experience" className="hover:text-white transition-colors">3D Portfolio</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">AI Editor</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">RAG Chatbot</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Analytics</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#how-it-works" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><button onClick={() => navigate(ROUTES.BUILDER)} className="hover:text-white transition-colors cursor-pointer">Live Studio</button></li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider">Company & Legal</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#home" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#home" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#home" className="hover:text-white transition-colors">Terms</a></li>
              <li><a href="#home" className="hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {APP_NAME}. All rights reserved. Powered by Google Gemini AI & Three.js WebGL.
        </div>
      </footer>

    </div>
  );
}
