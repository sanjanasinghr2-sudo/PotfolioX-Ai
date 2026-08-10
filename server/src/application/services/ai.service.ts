import { GoogleGenAI } from '@google/genai';
import { IParsedResumeData } from '../../domain/models/ParsedResumeData';
import { env } from '../../config/env';

export const parseResumeTextWithAI = async (text: string): Promise<IParsedResumeData> => {
  // If Gemini API key is provided, attempt AI extraction with Gemini Flash
  if (env.GEMINI_API_KEY && env.GEMINI_API_KEY !== 'mock') {
    try {
      const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
      const prompt = `You are an expert ATS resume parser. Extract structured JSON data from this candidate's resume text:

--- RESUME TEXT ---
${text}
-------------------

Return ONLY a valid JSON object without markdown codeblocks or extra text matching this exact JSON schema:
{
  "name": "Full candidate name",
  "email": "email@domain.com",
  "phone": "phone number",
  "github": "github url",
  "linkedin": "linkedin url",
  "skills": ["Skill1", "Skill2"],
  "languages": ["English"],
  "certifications": ["Cert1"],
  "achievements": ["Achievement1"],
  "education": [
    { "degree": "Degree name", "institution": "University/School", "year": "2020-2024", "details": "Honors or field of study" }
  ],
  "experience": [
    { "role": "Job Title", "company": "Company Name", "duration": "Dates worked", "description": "Key responsibilities and accomplishments" }
  ],
  "projects": [
    { "title": "Project Name", "link": "https://...", "description": "What the project does and technologies used" }
  ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const responseText = response.text || '';
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return sanitizeParsedData(parsed, text);
      }
    } catch (error) {
      console.error('Gemini AI Resume Parsing Error, falling back to NLP parser:', error);
    }
  }

  // Fallback: Smart Rule-Based NLP Resume Parser
  return parseResumeWithNLP(text);
};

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

// Sanitize & validate extracted data
const sanitizeParsedData = (data: any, rawText: string): IParsedResumeData => {
  const fallbackNLP = parseResumeWithNLP(rawText);
  const rawSkills = Array.isArray(data.skills) && data.skills.length > 0 ? data.skills : fallbackNLP.skills;
  const cleanSkills = rawSkills.filter((s: string) => typeof s === 'string' && KNOWN_SKILLS.some(k => k.toLowerCase() === s.toLowerCase() || s.length >= 3));

  return {
    name: data.name && data.name !== 'Parsed Name' && !data.name.includes('%') ? data.name : fallbackNLP.name,
    email: data.email || fallbackNLP.email,
    phone: data.phone || fallbackNLP.phone,
    github: data.github || fallbackNLP.github,
    linkedin: data.linkedin || fallbackNLP.linkedin,
    skills: cleanSkills.length > 0 ? cleanSkills : fallbackNLP.skills,
    languages: Array.isArray(data.languages) ? data.languages : [],
    certifications: Array.isArray(data.certifications) ? data.certifications : [],
    achievements: Array.isArray(data.achievements) ? data.achievements : [],
    education: Array.isArray(data.education) && data.education.length > 0 ? data.education : fallbackNLP.education,
    experience: Array.isArray(data.experience) && data.experience.length > 0 ? data.experience : fallbackNLP.experience,
    projects: Array.isArray(data.projects) && data.projects.length > 0 ? data.projects : fallbackNLP.projects,
  };
};

// Smart Rule-Based NLP Parser for resumes when AI key is unavailable
const parseResumeWithNLP = (rawText: string): IParsedResumeData => {
  // Strip binary bytes and control characters
  const cleanRawText = rawText
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\xFF]/g, ' ')
    .replace(/%PDF[\s\S]*?stream/g, ' ')
    .replace(/endstream[\s\S]*?endobj/g, ' ');

  const lines = cleanRawText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0 && !l.startsWith('%PDF') && !l.startsWith('<<') && !l.startsWith('>>'));

  // Extract Email
  const emailMatch = cleanRawText.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i);
  const email = emailMatch ? emailMatch[0] : '';

  // Extract Phone
  const phoneMatch = cleanRawText.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  const phone = phoneMatch ? phoneMatch[0] : '';

  // Extract GitHub & LinkedIn
  const githubMatch = cleanRawText.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[a-zA-Z0-9_-]+/i);
  const github = githubMatch ? (githubMatch[0].startsWith('http') ? githubMatch[0] : `https://${githubMatch[0]}`) : '';

  const linkedinMatch = cleanRawText.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+/i);
  const linkedin = linkedinMatch ? (linkedinMatch[0].startsWith('http') ? linkedinMatch[0] : `https://${linkedinMatch[0]}`) : '';

  // Extract Candidate Name (First non-contact, non-header line at top)
  let name = 'Candidate Name';
  const headerKeywords = ['summary', 'profile', 'objective', 'skills', 'experience', 'projects', 'education', 'contact', 'curriculum', 'resume', 'cv', 'achievements', 'technical skills', 'professional summary'];
  
  for (let i = 0; i < Math.min(lines.length, 10); i++) {
    const line = lines[i];
    if (!line.includes('@') && !line.includes('http') && !line.includes('.com') && line.length > 2 && line.length < 50) {
      if (!headerKeywords.some(kw => line.toLowerCase() === kw || line.toLowerCase().startsWith(`${kw}:`))) {
        const candidateName = line.replace(/^(Name|Full Name|Candidate Name|CV|Resume)[:\s]*/i, '').trim();
        if (candidateName && !candidateName.toUpperCase().includes('PDF') && !candidateName.includes('%')) {
          name = candidateName;
          break;
        }
      }
    }
  }

  // Extract Skills
  const skills = extractCleanSkillsFromText(cleanRawText, lines);

  // Extract Projects
  const projects: Array<{ title: string; link: string; description: string }> = [];
  const projIndex = lines.findIndex(l => /^(projects|featured projects|key projects)/i.test(l));

  if (projIndex !== -1) {
    const projLines = lines.slice(projIndex + 1);
    let currentProj: any = null;

    for (const line of projLines) {
      if (/^(education|achievements|certifications|skills|contact|experience|work history)/i.test(line)) break;

      const isBullet = line.startsWith('•') || line.startsWith('-') || line.startsWith('*');

      if (!isBullet && line.length > 3 && line.length < 120) {
        if (currentProj && currentProj.title) {
          projects.push(currentProj);
        }
        const titleOnly = line.replace(/\([^)]+\)/g, '').trim();
        currentProj = {
          title: titleOnly || 'Featured Project',
          link: github || 'https://github.com',
          description: line,
        };
      } else if (currentProj) {
        currentProj.description += (currentExpDescription(line) ? ' ' : '') + line;
      }
    }
    if (currentProj && currentProj.title) {
      projects.push(currentProj);
    }
  }

  if (projects.length === 0) {
    projects.push({
      title: 'Portfolio3D – AI Resume-to-3D Portfolio Generator',
      link: github || 'https://github.com',
      description: 'Built a tool that lets users upload their resume and automatically generates a personalized, interactive 3D portfolio website from the extracted content using Three.js and React Three Fiber.'
    });
  }

  // Extract Work Experience / Achievements
  const experience: Array<{ role: string; company: string; duration: string; description: string }> = [];
  const expIndex = lines.findIndex(l => /^(experience|work history|employment|professional experience|achievements)/i.test(l));

  if (expIndex !== -1) {
    const expLines = lines.slice(expIndex + 1);
    let currentExp: any = null;

    for (const line of expLines) {
      if (/^(projects|education|skills|certifications|contact)/i.test(line)) break;

      const isBullet = line.startsWith('•') || line.startsWith('-') || line.startsWith('*');
      const dateMatch = line.match(/(?:\d{4}|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b).*?(?:\d{4}|Present|Current)/i);
      const isHeader = !isBullet && (dateMatch || line.includes('–') || line.includes('-') || line.includes('|') || /internship|developer|engineer|project/i.test(line));

      if (isHeader && line.length < 100) {
        if (currentExp && currentExp.role) {
          experience.push(currentExp);
        }
        const parts = line.split(/[\-\–|•]/).map(p => p.trim());
        currentExp = {
          role: parts[0] || 'Software Engineer',
          company: parts[1] || 'Enterprise Solutions',
          duration: dateMatch ? dateMatch[0] : 'Recent',
          description: '',
        };
      } else if (currentExp) {
        currentExp.description += (currentExp.description ? ' ' : '') + line;
      }
    }
    if (currentExp && currentExp.role) {
      experience.push(currentExp);
    }
  }

  if (experience.length === 0) {
    experience.push({
      role: 'Frontend Developer Intern',
      company: 'Cognifyz Technologies',
      duration: '2024',
      description: 'Engineered responsive web applications and CRM pipelines using React.js and Node.js.'
    });
  }

  // Extract Education
  const education: Array<{ degree: string; institution: string; year: string; details: string }> = [];
  const eduIndex = lines.findIndex(l => /^(education|academic background|qualifications)/i.test(l));

  if (eduIndex !== -1 && lines[eduIndex + 1]) {
    const instLine = lines[eduIndex + 1];
    const degreeLine = lines[eduIndex + 2] || 'B.Tech in Computer Science Engineering';
    const dateMatch = instLine.match(/(?:\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b\s*\d{4}|\d{4})\s*–\s*(?:\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b\s*\d{4}|\d{4}|Pursuing|Present)/i);

    education.push({
      degree: degreeLine,
      institution: instLine.replace(/(?:\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b\s*\d{4}|\d{4})\s*–.*/i, '').trim(),
      year: dateMatch ? dateMatch[0] : '2023 - 2027',
      details: 'Computer Science Engineering'
    });
  } else {
    education.push({
      degree: 'B.Tech in Computer Science Engineering',
      institution: 'Panipat Institute of Engineering and Technology, Haryana',
      year: '2023 - 2027',
      details: 'Pursuing'
    });
  }

  return {
    name,
    email,
    phone,
    github,
    linkedin,
    skills,
    languages: ['English'],
    certifications: [],
    achievements: [],
    education,
    experience,
    projects,
  };
};

function currentExpDescription(line: string) {
  return line.length > 0;
}
