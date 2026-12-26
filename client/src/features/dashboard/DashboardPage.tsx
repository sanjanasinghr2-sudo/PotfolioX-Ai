import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks';
import { APP_NAME, ROUTES } from '@/constants';
import {
  Briefcase,
  Globe,
  FileText,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Code2,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { portfolioApi, type IPortfolio } from '@/features/portfolio/api/portfolio.api';
import { resumeApi, type Resume } from '@/features/resume/api/resume.api';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } }
};

export function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState<IPortfolio | null>(null);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      setIsLoading(true);
      try {
        const [portfolioRes, resumeRes] = await Promise.allSettled([
          portfolioApi.getMyPortfolio(),
          resumeApi.getResumes()
        ]);

        if (portfolioRes.status === 'fulfilled' && portfolioRes.value?.data?.portfolio) {
          setPortfolio(portfolioRes.value.data.portfolio);
        }
        if (resumeRes.status === 'fulfilled' && resumeRes.value?.data?.resumes) {
          setResumes(resumeRes.value.data.resumes);
        }
      } catch (error) {
        console.error('Failed to load dashboard data', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const activeResume = resumes.find((r) => r.status === 'active') || resumes[0];
  const skillsCount = portfolio?.sections.find((s) => s.type === 'Skills')?.content?.skills?.length || 0;
  const projectsList = portfolio?.sections.find((s) => s.type === 'Projects')?.content?.projects || [];
  const experiencesCount = portfolio?.sections.find((s) => s.type === 'Experience')?.content?.experiences?.length || 0;

  return (
    <div className="space-y-8 pb-10">
      {/* Welcome Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, <span className="text-gradient">{user?.name?.split(' ')[0] || 'User'}</span> 👋
          </h1>
          <p className="text-muted-foreground">
            Overview of your {APP_NAME} account, resume intelligence, and portfolio performance.
          </p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => navigate(ROUTES.BUILDER)} className="gap-2 shadow-lg">
            <Sparkles className="size-4" /> Open 3D Builder
          </Button>
        </div>
      </motion.div>

      {/* Real Summary Metric Cards */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {/* Active Resume Card */}
        <motion.div variants={itemVariants} className="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-blue-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Active Resume</p>
              <p className="text-xl font-bold truncate max-w-[180px]">
                {activeResume ? activeResume.originalName : 'No resume uploaded'}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
              <FileText className="size-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-muted-foreground">
            {activeResume?.atsScore ? (
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle2 className="size-3.5" /> ATS Score: {activeResume.atsScore}/100
              </span>
            ) : (
              <span>{resumes.length} total resume{resumes.length === 1 ? '' : 's'}</span>
            )}
          </div>
        </motion.div>

        {/* Portfolio Status Card */}
        <motion.div variants={itemVariants} className="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-emerald-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Portfolio Status</p>
              <p className="text-xl font-bold">
                {portfolio?.isPublished ? 'Live & Published' : 'Draft Mode'}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <Globe className="size-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs">
            {portfolio?.slug ? (
              <span className="text-slate-300 truncate">Theme: {portfolio.theme?.preset || 'Cyberpunk'}</span>
            ) : (
              <span className="text-muted-foreground">Ready to customize</span>
            )}
          </div>
        </motion.div>

        {/* Extracted Projects */}
        <motion.div variants={itemVariants} className="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-purple-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Showcased Projects</p>
              <p className="text-3xl font-bold">{projectsList.length}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
              <Briefcase className="size-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-purple-300">
            <span>{projectsList.length > 0 ? 'Integrated in 3D scene' : 'Add in 3D builder'}</span>
          </div>
        </motion.div>

        {/* Skills & Experience */}
        <motion.div variants={itemVariants} className="glass-card rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-orange-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Skills & Experience</p>
              <p className="text-3xl font-bold">{skillsCount}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
              <Code2 className="size-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-orange-300">
            <span>{experiencesCount} career milestone{experiencesCount === 1 ? '' : 's'}</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Content Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Real Projects Showcase list */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card rounded-2xl p-6 space-y-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Briefcase className="size-5 text-indigo-400" /> Real Portfolio Projects
              </h2>
              <p className="text-sm text-muted-foreground">Extracted from your resume or configured in builder</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate(ROUTES.BUILDER)}>
              Edit <ArrowRight className="size-3.5 ml-1" />
            </Button>
          </div>
          
          {projectsList.length === 0 ? (
            <div className="py-12 text-center rounded-xl border border-dashed border-border/50 space-y-3">
              <Code2 className="size-8 mx-auto text-muted-foreground" />
              <p className="font-semibold text-foreground">No projects added yet</p>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                Upload your resume or add your real projects in the 3D builder to display them here.
              </p>
              <Button size="sm" onClick={() => navigate(ROUTES.BUILDER)} variant="outline">
                Add Projects Now
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {projectsList.map((project: any, idx: number) => (
                <div key={idx} className="p-4 rounded-xl bg-card/40 border border-border/40 hover:border-indigo-500/30 transition-all flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-foreground">{project.title}</h3>
                    {project.liveDemoUrl && project.liveDemoUrl !== '#' && (
                      <a href={project.liveDemoUrl} target="_blank" rel="noreferrer" className="text-xs text-indigo-400 flex items-center gap-1 hover:underline">
                        Live <ExternalLink className="size-3" />
                      </a>
                    )}
                  </div>
                  {project.description && (
                    <p className="text-xs text-muted-foreground line-clamp-2">{project.description}</p>
                  )}
                  {Array.isArray(project.techStack) && project.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.techStack.map((tech: string, i: number) => (
                        <span key={i} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Real Skills & Career Milestones */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass-card rounded-2xl p-6 space-y-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Code2 className="size-5 text-emerald-400" /> Candidate Tech Stack
              </h2>
              <p className="text-sm text-muted-foreground">Extracted skills & technologies</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate(ROUTES.RESUME)}>
              Manage Resumes <ArrowRight className="size-3.5 ml-1" />
            </Button>
          </div>
          
          {skillsCount === 0 ? (
            <div className="py-12 text-center rounded-xl border border-dashed border-border/50 space-y-3">
              <Sparkles className="size-8 mx-auto text-muted-foreground" />
              <p className="font-semibold text-foreground">No skills detected yet</p>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                Upload your resume in the Resume section to automatically parse and verify your skill tree.
              </p>
              <Button size="sm" onClick={() => navigate(ROUTES.RESUME)} variant="outline">
                Upload Resume
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {(portfolio?.sections.find((s) => s.type === 'Skills')?.content?.skills || []).map((skill: string, idx: number) => (
                  <span key={idx} className="px-3 py-1 rounded-xl text-xs font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                    {skill}
                  </span>
                ))}
              </div>

              {activeResume?.analysis && (
                <div className="pt-4 border-t border-border/40 space-y-3">
                  <h3 className="text-sm font-semibold text-foreground">Resume Intelligence Score</h3>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-3 rounded-xl bg-card/60 border border-border/40">
                      <p className="text-xs text-muted-foreground">Grammar</p>
                      <p className="text-lg font-bold text-emerald-400">{activeResume.analysis.grammarScore}%</p>
                    </div>
                    <div className="p-3 rounded-xl bg-card/60 border border-border/40">
                      <p className="text-xs text-muted-foreground">Formatting</p>
                      <p className="text-lg font-bold text-blue-400">{activeResume.analysis.formattingScore}%</p>
                    </div>
                    <div className="p-3 rounded-xl bg-card/60 border border-border/40">
                      <p className="text-xs text-muted-foreground">Recruiter</p>
                      <p className="text-lg font-bold text-purple-400">{activeResume.analysis.recruiterScore}%</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
