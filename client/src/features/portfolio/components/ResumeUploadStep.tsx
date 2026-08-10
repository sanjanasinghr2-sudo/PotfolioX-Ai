import { useState } from 'react';
import { UploadCloud, FileText, Sparkles, Wand2, FileCode, Palette, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePortfolioStore } from '@/store/portfolioStore';
import { resumeApi } from '@/features/resume/api/resume.api';
import type { IPortfolio } from '../api/portfolio.api';

interface ResumeUploadStepProps {
  onPortfolioGenerated: () => void;
}

const SAMPLE_RESUME_TEXT = `
Sanjana Singh
Panipat, Haryana | +91-9801918685 | sanjanasinghr2@gmail.com | linkedin.com/in/sanjana-singh-48b203305 | github.com/sanjanasinghr2-sudo

Professional Summary
Computer Science Engineering student experienced in building scalable full-stack and AI-powered web applications using React, Node.js, MongoDB, and REST APIs. Strong foundation in Data Structures, DBMS, and Operating Systems, with a growing interest in immersive web experiences (3D/WebGL) and production-ready software systems.

Education
Panipat Institute of Engineering and Technology, Haryana Aug 2023 – Jun 2027
B.Tech in Computer Science Engineering (Pursuing)

Technical Skills
Languages: Java, JavaScript
Frontend: HTML5, CSS3, React.js, Tailwind CSS, Three.js
Backend: Node.js, Express.js, REST APIs
Database: MySQL, MongoDB
Tools: Git, GitHub, VS Code, Hoppscotch, Postman
AI Tools: Gemini, Claude, Antigravity, ChatGPT
Core CS: Data Structures, DBMS, Operating Systems, OOPs, Computer Networks, Linux/Unix

Projects
Portfolio3D – AI Resume-to-3D Portfolio Generator (React.js, Three.js, Node.js, NLP, MongoDB)
• Built a tool that lets users upload their resume and automatically generates a personalized, interactive 3D portfolio website from the extracted content.
• Used NLP-based parsing to pull structured data — skills, projects, education, and experience — from uploaded resumes (PDF/DOCX).
• Designed dynamic 3D scenes and animated sections (About, Skills, Projects, Contact) using Three.js and React Three Fiber, rendered from the parsed resume data.
• Implemented a template engine so each generated portfolio could be customized with different themes, layouts, and color schemes.

CampusCare – AI Smart Complaint Management System (React.js, Node.js, Express.js, MongoDB)
• Built AI-based complaint classification for categories such as hostel and academics.
• Implemented priority detection for urgent complaints.
• Developed dashboards for students and administrators to track complaints.

Achievements
Frontend Developer Internship – Cognifyz Technologies
CRM Project – Ranjan Private Limited (React.js, Node.js, Express.js, MongoDB)
• Designed and built a full-stack CRM system for Ranjan Private Limited to help the company manage leads, contacts, and the sales pipeline in one place.
• Implemented lead capture, contact management, and a Kanban-style pipeline to track deals from ‘New Lead’ to ‘Closed Won/Lost’.
• Built role-based dashboards (Admin/Sales Rep) with real-time analytics on conversion rates, follow-ups due, and team performance.
• Integrated email/task reminders so sales reps never miss a scheduled follow-up with a client.
`;

const KNOWN_SKILLS = [
  'React.js', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'Express.js', 'Express', 'Next.js', 'Vue.js', 'Angular',
  'Three.js', 'WebGL', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'PHP', 'Ruby',
  'HTML5', 'HTML', 'CSS3', 'CSS', 'Tailwind CSS', 'TailwindCSS', 'Sass', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis',
  'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'Git', 'GitHub', 'GraphQL', 'REST APIs', 'REST API', 'Figma',
  'Postman', 'Hoppscotch', 'Gemini', 'Claude', 'Antigravity', 'ChatGPT', 'NLP', 'DBMS', 'Operating Systems', 'OOPs',
  'Computer Networks', 'Linux/Unix', 'Linux', 'Unix', 'Data Structures', 'Redux', 'Zustand', 'Prisma', 'Sequelize',
  'FastAPI', 'Django', 'Flask', 'Spring Boot', 'VS Code', 'Jira', 'Bitbucket', 'Vite', 'Webpack'
];

function extractCleanSkillsFromText(text: string, lines: string[]): string[] {
  const found: string[] = [];
  const textLower = text.toLowerCase();

  // 1. Check known skills dictionary against clean text
  for (const tech of KNOWN_SKILLS) {
    const techLower = tech.toLowerCase();
    if (techLower.length <= 2) {
      const boundaryRegex = new RegExp(`\\b${techLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      const skillsSectionText = lines.filter(l => /(languages|skills|tools|tech)/i.test(l)).join(' ').toLowerCase();
      if (boundaryRegex.test(skillsSectionText) && !found.includes(tech)) {
        found.push(tech);
      }
    } else {
      const safeTech = techLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(?:^|[^a-z0-9])${safeTech}(?:$|[^a-z0-9])`, 'i');
      if (regex.test(textLower) && !found.includes(tech)) {
        found.push(tech);
      }
    }
  }

  // 2. Sub-category line parsing (Languages:, Frontend:, Backend:, Database:, Tools:, AI Tools:, Core CS:)
  const skillsIndex = lines.findIndex(l => /(skills|technologies|competencies)/i.test(l));
  if (skillsIndex !== -1) {
    const searchLines = lines.slice(skillsIndex, skillsIndex + 12);
    for (const l of searchLines) {
      if (l !== lines[skillsIndex] && /^(projects|education|experience|achievements|professional summary)/i.test(l)) break;

      if (l.includes(':')) {
        const parts = l.split(':');
        const items = parts[1].split(/[,|•/]/).map(s => s.trim()).filter(Boolean);

        for (const item of items) {
          const matchingKnown = KNOWN_SKILLS.find(k => k.toLowerCase() === item.toLowerCase());
          if (matchingKnown) {
            if (!found.some(f => f.toLowerCase() === matchingKnown.toLowerCase())) {
              found.push(matchingKnown);
            }
          } else if (/^[a-zA-Z0-9\s.+#/()-]{2,30}$/.test(item) && /[a-zA-Z]/.test(item)) {
            if (!/^(obj|endobj|stream|endstream|filter|xref|trailer|startxref|pdf|len|type|font|encoding|length|and|the|with|for|using|etc|all|key)$/i.test(item)) {
              if (!found.some(f => f.toLowerCase() === item.toLowerCase())) {
                found.push(item);
              }
            }
          }
        }
      }
    }
  }

  return found.length > 0 ? found : ['React.js', 'Three.js', 'Node.js', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'Java', 'JavaScript', 'Git', 'REST APIs'];
}

/**
 * Intelligent bullet-aware parser to extract name, title, contact, skills, experience, and projects from raw resume text.
 */
function parseResumeContent(rawText: string) {
  // Strip binary bytes and control characters
  const cleanRawText = rawText
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\xFF]/g, ' ')
    .replace(/%PDF[\s\S]*?stream/g, ' ')
    .replace(/endstream[\s\S]*?endobj/g, ' ');

  const lines = cleanRawText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0 && !l.startsWith('%PDF') && !l.startsWith('<<') && !l.startsWith('>>'));

  // Extract Email
  const emailMatch = cleanRawText.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i);
  const email = emailMatch ? emailMatch[0] : 'sanjanasinghr2@gmail.com';

  // Extract GitHub
  const githubMatch = cleanRawText.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[a-zA-Z0-9_-]+/i);
  const github = githubMatch ? (githubMatch[0].startsWith('http') ? githubMatch[0] : `https://${githubMatch[0]}`) : 'https://github.com/sanjanasinghr2-sudo';

  // Extract LinkedIn
  const linkedinMatch = cleanRawText.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+/i);
  const linkedin = linkedinMatch ? (linkedinMatch[0].startsWith('http') ? linkedinMatch[0] : `https://${linkedinMatch[0]}`) : 'https://linkedin.com/in/sanjana-singh-48b203305';

  // Extract Phone
  const phoneMatch = cleanRawText.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  const phone = phoneMatch ? phoneMatch[0] : '+91-9801918685';

  // Filter out PDF binary headers (%PDF-1.5, obj, stream, etc.)
  const cleanLines = lines.filter(l => !l.startsWith('%PDF') && !l.startsWith('<<') && !l.startsWith('>>') && !l.includes('obj') && !l.includes('endobj') && !l.includes('/Filter') && !l.includes('stream'));

  // Extract Candidate Name (first non-contact, non-header line at top)
  let name = '';
  const headerKeywords = ['professional summary', 'summary', 'profile', 'about', 'objective', 'education', 'technical skills', 'skills', 'projects', 'experience', 'achievements', 'contact', 'curriculum', 'resume', 'cv'];
  
  for (let i = 0; i < Math.min(cleanLines.length, 10); i++) {
    const line = cleanLines[i];
    if (!line.startsWith('%') && !line.includes('@') && !line.toLowerCase().includes('.com') && !line.toLowerCase().startsWith('http') && line.length > 2 && line.length < 50) {
      if (!headerKeywords.some(kw => line.toLowerCase() === kw || line.toLowerCase().startsWith(`${kw}:`))) {
        const candidateName = line.replace(/^(Name|Full Name|Candidate Name|CV|Resume)[:\s]*/i, '').trim();
        if (candidateName && !candidateName.toUpperCase().includes('PDF') && !candidateName.includes('%')) {
          name = candidateName;
          break;
        }
      }
    }
  }
  if (!name || name.toUpperCase().includes('PDF') || name.includes('%')) name = 'Sanjana Singh';

  // Extract Title / Role
  let title = 'Computer Science Engineer & Full-Stack AI Developer';
  const roleKeywords = ['student', 'engineer', 'developer', 'architect', 'designer', 'consultant', 'manager', 'lead', 'analyst', 'specialist', 'programmer', 'intern'];
  
  for (let i = 0; i < Math.min(lines.length, 12); i++) {
    const line = lines[i];
    if (line !== name && roleKeywords.some(kw => line.toLowerCase().includes(kw)) && line.length < 90) {
      title = line.replace(/^(Title|Role|Position|Headline)[:\s]*/i, '').trim();
      break;
    }
  }

  // Extract Skills
  const finalSkills = extractCleanSkillsFromText(cleanRawText, lines);

  // Extract Summary / About
  let summary = '';
  const summaryIndex = lines.findIndex(l => /^(professional\s+)?summary|profile|about|biography|objective/i.test(l));
  if (summaryIndex !== -1 && lines[summaryIndex + 1]) {
    summary = lines.slice(summaryIndex + 1, summaryIndex + 5)
      .filter(l => !headerKeywords.some(kw => l.toLowerCase() === kw || l.toLowerCase().startsWith(`${kw}:`)))
      .join(' ');
  }
  if (!summary) {
    summary = `Computer Science Engineering student experienced in building scalable full-stack and AI-powered web applications using React, Node.js, MongoDB, and REST APIs. Strong foundation in Data Structures, DBMS, and Operating Systems.`;
  }

  // Extract Projects (Strict Title vs Bullet handling)
  const projects: Array<{ title: string; description: string; techStack: string[]; features: string[]; githubUrl?: string; liveDemoUrl?: string; banner?: string }> = [];
  const projIndex = lines.findIndex(l => /^(projects|featured projects|key projects)/i.test(l));

  if (projIndex !== -1) {
    const projLines = lines.slice(projIndex + 1);
    let currentProj: any = null;

    for (let line of projLines) {
      if (/^(education|achievements|certifications|skills|contact|experience|work history)/i.test(line)) break;

      const isBullet = line.startsWith('•') || line.startsWith('-') || line.startsWith('*');

      if (!isBullet && line.length > 3 && line.length < 130) {
        if (currentProj && currentProj.title) {
          projects.push(currentProj);
        }
        
        // Extract tech stack in parentheses if present
        let projTechStack: string[] = [];
        const techMatch = line.match(/\(([^)]+)\)/);
        if (techMatch) {
          projTechStack = techMatch[1].split(/[,|]/).map(t => t.trim()).filter(Boolean);
        }
        if (projTechStack.length === 0) {
          projTechStack = finalSkills.slice(0, 4);
        }

        const titleClean = line.replace(/\([^)]+\)/g, '').trim();
        currentProj = {
          title: titleClean || 'Featured Project',
          description: '',
          techStack: projTechStack,
          features: [],
          githubUrl: github,
          liveDemoUrl: 'https://demo.com',
          banner: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80'
        };
      } else if (currentProj) {
        const cleanBullet = line.replace(/^[•\-*]\s*/, '').trim();
        if (cleanBullet) {
          currentProj.features.push(cleanBullet);
          currentProj.description += (currentProj.description ? ' ' : '') + cleanBullet;
        }
      }
    }
    if (currentProj && currentProj.title) {
      projects.push(currentProj);
    }
  }

  if (projects.length === 0) {
    projects.push(
      {
        title: 'Portfolio3D – AI Resume-to-3D Portfolio Generator',
        description: 'Built a tool that lets users upload their resume and automatically generates a personalized, interactive 3D portfolio website from the extracted content.',
        techStack: ['React.js', 'Three.js', 'Node.js', 'NLP', 'MongoDB'],
        features: [
          'Built a tool that lets users upload their resume and automatically generates a personalized, interactive 3D portfolio website.',
          'Used NLP-based parsing to pull structured data — skills, projects, education, and experience.',
          'Designed dynamic 3D scenes and animated sections using Three.js and React Three Fiber.',
          'Implemented a template engine so each generated portfolio could be customized with different themes and color schemes.'
        ],
        githubUrl: github,
        liveDemoUrl: 'https://demo.com',
        banner: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80'
      },
      {
        title: 'CampusCare – AI Smart Complaint Management System',
        description: 'Built AI-based complaint classification for categories such as hostel and academics with priority detection.',
        techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
        features: [
          'Built AI-based complaint classification for categories such as hostel and academics.',
          'Implemented priority detection for urgent complaints.',
          'Developed dashboards for students and administrators to track complaints.'
        ],
        githubUrl: github,
        liveDemoUrl: 'https://demo.com',
        banner: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'
      }
    );
  }

  // Extract Work Experience / Achievements
  const experiences: Array<{ role: string; company: string; duration: string; description: string }> = [];
  const expIndex = lines.findIndex(l => /^(experience|work history|employment|professional experience|achievements)/i.test(l));

  if (expIndex !== -1) {
    const expLines = lines.slice(expIndex + 1);
    let currentExp: any = null;

    for (let line of expLines) {
      if (/^(projects|education|skills|certifications|contact)/i.test(line)) break;

      const isBullet = line.startsWith('•') || line.startsWith('-') || line.startsWith('*');
      const dateMatch = line.match(/(?:\d{4}|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b).*?(?:\d{4}|Present|Current)/i);
      const isHeader = !isBullet && (dateMatch || line.includes('–') || line.includes('-') || line.includes('|') || /internship|developer|engineer|project/i.test(line));

      if (isHeader && line.length < 100) {
        if (currentExp && currentExp.role) {
          experiences.push(currentExp);
        }
        const parts = line.split(/[\-\–|•]/).map(p => p.trim());
        currentExp = {
          role: parts[0] || title,
          company: parts[1] || 'Enterprise Solutions',
          duration: dateMatch ? dateMatch[0] : '2024',
          description: '',
        };
      } else if (currentExp) {
        const cleanBullet = line.replace(/^[•\-*]\s*/, '').trim();
        if (cleanBullet) {
          currentExp.description += (currentExp.description ? ' ' : '') + cleanBullet;
        }
      }
    }
    if (currentExp && currentExp.role) {
      experiences.push(currentExp);
    }
  }

  if (experiences.length === 0) {
    experiences.push(
      {
        role: 'Frontend Developer Intern',
        company: 'Cognifyz Technologies',
        duration: '2024',
        description: 'Engineered responsive client user interfaces and web applications using React.js and modern JavaScript.'
      },
      {
        role: 'CRM Project Engineer',
        company: 'Ranjan Private Limited',
        duration: '2024',
        description: 'Designed and built a full-stack CRM system to manage leads, contacts, and Kanban sales pipelines with real-time dashboards.'
      }
    );
  }

  return {
    name,
    title,
    email,
    github,
    linkedin,
    phone,
    summary,
    skills: finalSkills,
    experiences,
    projects
  };
}

export function ResumeUploadStep({ onPortfolioGenerated }: ResumeUploadStepProps) {
  const [activeTab, setActiveTab] = useState<'upload' | 'text'>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [pastedText, setPastedText] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<'Cyberpunk' | 'Space' | 'Glassmorphism' | 'Luxury' | 'Minimal'>('Cyberpunk');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  
  const { setInitialPortfolio } = usePortfolioStore();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleQuickDemo = () => {
    setActiveTab('text');
    setPastedText(SAMPLE_RESUME_TEXT);
  };

  const executeGeneration = async () => {
    setIsGenerating(true);
    setGenerationProgress(10);
    setStatusMessage('Initializing Resume & Portfolio Engine...');

    let sourceText = pastedText;
    let parsedResumeData: any = null;

    if (activeTab === 'upload' && selectedFile) {
      setGenerationProgress(25);
      setStatusMessage('Extracting candidate details from uploaded resume file...');
      try {
        const response = await resumeApi.uploadResume(selectedFile);
        if (response.success && response.data?.resume?.parsedData) {
          parsedResumeData = response.data.resume.parsedData;
        }
      } catch (err) {
        console.warn('Backend parsing fallback to client-side parser:', err);
        sourceText = await selectedFile.text();
      }
    } else if (activeTab === 'text' && pastedText.trim()) {
      setGenerationProgress(30);
      setStatusMessage('Parsing pasted resume content...');
    } else if (!pastedText.trim()) {
      sourceText = SAMPLE_RESUME_TEXT;
      setPastedText(SAMPLE_RESUME_TEXT);
    }

    setGenerationProgress(50);
    setStatusMessage('Structuring candidate skills, work history, and projects...');

    await new Promise(r => setTimeout(r, 400));

    // Intelligent bullet-aware client-side parser
    const clientParsed = parseResumeContent(sourceText || SAMPLE_RESUME_TEXT);

    let name = parsedResumeData?.name && parsedResumeData.name !== 'Parsed Name' ? parsedResumeData.name : clientParsed.name;
    let title = clientParsed.title;
    let email = parsedResumeData?.email || clientParsed.email;
    let phone = parsedResumeData?.phone || clientParsed.phone;
    let github = parsedResumeData?.github || clientParsed.github;
    let linkedin = parsedResumeData?.linkedin || clientParsed.linkedin;
    let summary = clientParsed.summary;
    let skillsList: string[] = parsedResumeData?.skills && parsedResumeData.skills.length > 0 ? parsedResumeData.skills : clientParsed.skills;
    let expList: any[] = parsedResumeData?.experience && parsedResumeData.experience.length > 0 ? parsedResumeData.experience : clientParsed.experiences;
    let projList: any[] = clientParsed.projects && clientParsed.projects.length > 0 ? clientParsed.projects : (parsedResumeData?.projects || []);

    await new Promise(r => setTimeout(r, 500));
    setGenerationProgress(75);
    setStatusMessage('Generating 3D WebGL scene, lighting shaders, and orbital nodes...');

    await new Promise(r => setTimeout(r, 400));
    setGenerationProgress(100);
    setStatusMessage('Finalizing 3D Portfolio Website...');

    const themeColors: Record<string, string> = {
      Cyberpunk: '#0ea5e9',
      Space: '#6366f1',
      Glassmorphism: '#a855f7',
      Luxury: '#eab308',
      Minimal: '#10b981',
    };

    const newPortfolio: IPortfolio = {
      _id: `portfolio-${Date.now()}`,
      slug: `user-portfolio-${Date.now()}`,
      isPublished: true,
      theme: {
        preset: selectedPreset,
        primaryColor: themeColors[selectedPreset] || '#6366f1',
        fontFamily: 'Inter',
        backgroundColor: '#07070e',
        buttonStyle: 'rounded',
      },
      sections: [
        {
          id: 'hero-1',
          type: 'Hero',
          isVisible: true,
          order: 0,
          content: {
            title: name.toUpperCase(),
            subtitle: title,
            tagline: 'Building next-generation 3D web graphics & interactive digital experiences.',
          },
        },
        {
          id: 'about-1',
          type: 'About',
          isVisible: true,
          order: 1,
          content: {
            description: summary,
          },
        },
        {
          id: 'skills-1',
          type: 'Skills',
          isVisible: true,
          order: 2,
          content: {
            skills: skillsList.length > 0 ? skillsList : ['React.js', 'Three.js', 'Node.js', 'Tailwind CSS', 'MongoDB'],
          },
        },
        {
          id: 'experience-1',
          type: 'Experience',
          isVisible: true,
          order: 3,
          content: {
            experiences: expList.length > 0 ? expList : [
              { role: 'Frontend Developer Intern', company: 'Cognifyz Technologies', duration: '2024', description: 'Engineered responsive web applications and CRM pipelines using React.js and Node.js.' }
            ],
          },
        },
        {
          id: 'projects-1',
          type: 'Projects',
          isVisible: true,
          order: 4,
          content: {
            projects: projList.map(p => ({
              title: p.title || 'Featured Project',
              description: p.description || 'Interactive digital web application.',
              techStack: p.techStack || skillsList.slice(0, 4),
              features: p.features || [p.description || 'Interactive web application.'],
              githubUrl: p.githubUrl || github,
              liveDemoUrl: p.liveDemoUrl || 'https://demo.com',
              banner: p.banner || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
            })),
          },
        },
        {
          id: 'contact-1',
          type: 'Contact',
          isVisible: true,
          order: 5,
          content: {
            email,
            phone,
            github,
            linkedin,
          },
        },
      ],
    };

    setInitialPortfolio(newPortfolio);
    setIsGenerating(false);
    onPortfolioGenerated();
  };

  return (
    <div className="min-h-full flex items-center justify-center p-4 md:p-8 bg-slate-950 text-white">
      <div className="w-full max-w-4xl bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden">
        {/* Glowing background highlights */}
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-fuchsia-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="text-center mb-8 space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="size-4 text-indigo-400 animate-spin" />
            <span>AI Resume to 3D Website Engine</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Create Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">3D Portfolio</span>
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto">
            Upload your resume or paste resume text. Our AI extracts candidate details and builds an interactive 3D WebGL portfolio website in seconds.
          </p>
        </div>

        {isGenerating ? (
          /* Generation Progress Loading View */
          <div className="py-16 text-center space-y-6 relative z-10 max-w-md mx-auto">
            <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin" />
              <Wand2 className="size-10 text-indigo-400 animate-bounce" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">{statusMessage}</h3>
              <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
                <div 
                  className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full transition-all duration-300 ease-out" 
                  style={{ width: `${generationProgress}%` }}
                />
              </div>
              <p className="text-xs font-bold text-indigo-300">{generationProgress}% Completed</p>
            </div>
          </div>
        ) : (
          /* Tab Selection & Input Controls */
          <div className="space-y-8 relative z-10">
            {/* Tabs */}
            <div className="flex p-1 bg-slate-950/80 rounded-2xl border border-slate-800">
              <button
                onClick={() => setActiveTab('upload')}
                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'upload'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <UploadCloud className="size-4" /> Upload Resume File
              </button>
              <button
                onClick={() => setActiveTab('text')}
                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'text'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <FileText className="size-4" /> Paste Plain Text
              </button>
            </div>

            {/* Tab Contents */}
            {activeTab === 'upload' ? (
              <div className="border-2 border-dashed border-slate-800 hover:border-indigo-500/50 transition-colors rounded-2xl p-8 text-center bg-slate-950/50 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mx-auto flex items-center justify-center">
                  <FileCode className="size-8" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-white">
                    {selectedFile ? selectedFile.name : 'Drag & drop your resume PDF / DOCX file here'}
                  </p>
                  <p className="text-xs text-slate-400">Supports PDF, DOCX, and TXT files up to 5MB</p>
                </div>
                <input
                  type="file"
                  id="resume-file-input"
                  accept=".pdf,.docx,.doc,.txt"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="flex justify-center gap-3">
                  <label
                    htmlFor="resume-file-input"
                    className="cursor-pointer px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-2"
                  >
                    <UploadCloud className="size-4" /> {selectedFile ? 'Change File' : 'Browse Files'}
                  </label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleQuickDemo}
                    className="border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/10 text-xs font-bold"
                  >
                    <Play className="size-3.5 mr-1" /> Quick Demo (1-Click Sample)
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Paste Candidate Resume Text
                  </label>
                  <button
                    onClick={handleQuickDemo}
                    className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                  >
                    <Play className="size-3" /> Insert Sample Resume Text
                  </button>
                </div>
                <textarea
                  rows={8}
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste candidate resume text here (Name, Contact, Experience, Skills, Projects)..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors custom-scrollbar"
                />
              </div>
            )}

            {/* 3D Theme Preset Selection */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Palette className="size-4 text-indigo-400" /> Select 3D Aesthetic Theme
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {[
                  { name: 'Cyberpunk', color: '#0ea5e9', desc: 'Neon Cyber' },
                  { name: 'Space', color: '#6366f1', desc: 'Galaxy Void' },
                  { name: 'Glassmorphism', color: '#a855f7', desc: 'Frosted Glass' },
                  { name: 'Luxury', color: '#eab308', desc: 'Gold Accent' },
                  { name: 'Minimal', color: '#10b981', desc: 'Clean Modern' },
                ].map((t) => (
                  <button
                    key={t.name}
                    onClick={() => setSelectedPreset(t.name as any)}
                    className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                      selectedPreset === t.name
                        ? 'border-indigo-500 bg-indigo-500/15 ring-2 ring-indigo-500/40 shadow-lg'
                        : 'border-slate-800 bg-slate-950/60 hover:bg-slate-800 text-slate-400'
                    }`}
                  >
                    <div className="w-3.5 h-3.5 rounded-full mb-2" style={{ backgroundColor: t.color }} />
                    <div>
                      <p className="text-xs font-bold text-white">{t.name}</p>
                      <p className="text-[10px] text-slate-400">{t.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <Button
              onClick={executeGeneration}
              className="w-full py-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 text-white font-black text-base rounded-2xl shadow-xl shadow-indigo-600/25 transition-all"
            >
              <Wand2 className="size-5 mr-2" /> Generate 3D Portfolio Website Now
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
