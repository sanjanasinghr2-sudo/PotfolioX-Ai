import type { IResumeAnalysis } from '../api/resume.api';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Target, CheckCircle2, AlertCircle, ArrowLeft, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface ResumeAnalyticsDashboardProps {
  analysis: IResumeAnalysis;
  onBack: () => void;
}

export function ResumeAnalyticsDashboard({ analysis, onBack }: ResumeAnalyticsDashboardProps) {
  const chartData = [
    { subject: 'ATS Match', A: analysis.atsScore, fullMark: 100 },
    { subject: 'Grammar', A: analysis.grammarScore, fullMark: 100 },
    { subject: 'Formatting', A: analysis.formattingScore, fullMark: 100 },
    { subject: 'Recruiter Appeal', A: analysis.recruiterScore, fullMark: 100 },
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={onBack}>
          <ArrowLeft className="size-4" />
        </Button>
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gradient">Resume Analytics</h2>
          <p className="text-sm text-muted-foreground mt-1">Deep dive into your resume's performance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Radar Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-1 glass-card rounded-2xl p-6 flex flex-col items-center justify-center min-h-[350px]"
        >
          <h3 className="text-lg font-semibold w-full text-left mb-4">Performance Radar</h3>
          <div className="w-full h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 15, 35, 0.9)', 
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px'
                  }} 
                />
                <Radar name="Score" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.5} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center w-full mt-4">
            <div className="text-center">
              <p className="text-4xl font-bold text-indigo-400">{analysis.atsScore}</p>
              <p className="text-xs text-muted-foreground">Overall ATS Score</p>
            </div>
          </div>
        </motion.div>

        {/* Detailed Stats */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div className="glass-card p-5 rounded-xl border border-emerald-500/20 bg-emerald-500/5">
              <div className="flex justify-between items-start mb-2">
                <Target className="size-5 text-emerald-400" />
                <span className="text-2xl font-bold text-emerald-400">{analysis.grammarScore}</span>
              </div>
              <p className="font-medium">Grammar & Syntax</p>
              <p className="text-xs text-muted-foreground mt-1">Excellent sentence structure</p>
            </div>
            
            <div className="glass-card p-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5">
              <div className="flex justify-between items-start mb-2">
                <CheckCircle2 className="size-5 text-cyan-400" />
                <span className="text-2xl font-bold text-cyan-400">{analysis.formattingScore}</span>
              </div>
              <p className="font-medium">Formatting</p>
              <p className="text-xs text-muted-foreground mt-1">Easily readable by ATS bots</p>
            </div>

            <div className="glass-card p-5 rounded-xl border border-purple-500/20 bg-purple-500/5">
              <div className="flex justify-between items-start mb-2">
                <Target className="size-5 text-purple-400" />
                <span className="text-2xl font-bold text-purple-400">{analysis.recruiterScore}</span>
              </div>
              <p className="font-medium">Recruiter Appeal</p>
              <p className="text-xs text-muted-foreground mt-1">Impactful action verbs used</p>
            </div>
          </motion.div>

          {/* Missing Skills */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 rounded-xl border border-orange-500/20"
          >
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="size-5 text-orange-400" />
              <h3 className="text-lg font-semibold">Missing Key Skills</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Adding these skills can significantly boost your ATS match rate for targeted roles.
            </p>
            <div className="flex flex-wrap gap-2">
              {analysis.missingSkills.map((skill, idx) => (
                <span key={idx} className="px-3 py-1.5 rounded-lg bg-orange-500/10 text-orange-400 text-sm font-medium">
                  + {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Keyword Analysis */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-6 rounded-2xl"
      >
        <div className="flex items-center gap-2 mb-6">
          <Lightbulb className="size-5 text-yellow-400" />
          <h3 className="text-lg font-semibold">Keyword Distribution</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {analysis.keywordAnalysis.map((kw, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-card/30 border border-border/40">
              <span className="font-medium text-foreground">{kw.keyword}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">Used {kw.count}x</span>
                <span className={`w-2 h-2 rounded-full ${
                  kw.relevance === 'high' ? 'bg-emerald-400' : kw.relevance === 'medium' ? 'bg-yellow-400' : 'bg-slate-400'
                }`} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
