export interface IParsedResumeData {
  name: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  skills: string[];
  languages: string[];
  certifications: string[];
  achievements: string[];
  education: Array<{
    degree: string;
    institution: string;
    year: string;
    details: string;
  }>;
  experience: Array<{
    role: string;
    company: string;
    duration: string;
    description: string;
  }>;
  projects: Array<{
    title: string;
    link: string;
    description: string;
  }>;
}
