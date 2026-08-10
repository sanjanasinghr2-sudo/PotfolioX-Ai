import { useState } from 'react';
import { generationApi, type GenerationType } from '../api/generation.api';
import { Button } from '@/components/ui/button';
import { Sparkles, Check, X, RefreshCw, Edit2, Save, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AIContentGeneratorProps {
  resumeId: string;
  onAccept: (type: GenerationType, content: string) => void;
}

export function AIContentGenerator({ resumeId, onAccept }: AIContentGeneratorProps) {
  const [activeType, setActiveType] = useState<GenerationType | null>(null);
  const [suggestion, setSuggestion] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState('');

  const generationOptions: { type: GenerationType; label: string; desc: string }[] = [
    { type: 'about', label: 'About Me', desc: 'Craft a compelling personal identity statement.' },
    { type: 'summary', label: 'Career Summary', desc: 'Summarize your professional trajectory.' },
    { type: 'objective', label: 'Career Objective', desc: 'Target your next ambitious role.' },
    { type: 'skills', label: 'Skills Description', desc: 'Narrative summary of your technical prowess.' },
    { type: 'experience', label: 'Experience Description', desc: 'Impactful bullet points for a role.' },
    { type: 'project', label: 'Project Description', desc: 'Problem-solution impact for a project.' },
  ];

  const handleGenerate = async (type: GenerationType) => {
    setActiveType(type);
    setIsGenerating(true);
    setSuggestion('');
    setIsEditing(false);
    
    try {
      const response = await generationApi.suggestContent(resumeId, type);
      if (response.data) {
        setSuggestion(response.data.suggestion);
        setEditedContent(response.data.suggestion);
      }
    } catch (error) {
      console.error('Failed to generate content', error);
      setSuggestion('Failed to connect to AI. Please try again later.');
      setEditedContent('Failed to connect to AI. Please try again later.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReject = () => {
    setActiveType(null);
    setSuggestion('');
  };

  const handleAccept = () => {
    if (activeType) {
      onAccept(activeType, isEditing ? editedContent : suggestion);
      setActiveType(null);
      setSuggestion('');
    }
  };

  return (
    <div className="glass-card rounded-2xl p-8 space-y-6 animate-fade-in">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-lg bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-400">
            <Sparkles className="size-4" />
          </div>
          <h2 className="text-xl font-bold tracking-tight">AI Content Generator</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Use the Gemini API to craft professional summaries, objectives, and descriptions based on your parsed resume.
        </p>
      </div>

      {!activeType ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {generationOptions.map((opt) => (
            <div key={opt.type} className="p-4 rounded-xl border border-border/40 bg-card/30 hover:bg-card/50 transition-colors flex flex-col justify-between">
              <div>
                <h3 className="font-medium text-foreground flex items-center gap-2">
                  {opt.label}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 mb-4">{opt.desc}</p>
              </div>
              <Button 
                variant="secondary" 
                size="sm" 
                className="w-full text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20"
                onClick={() => handleGenerate(opt.type)}
              >
                <Sparkles className="size-3 mr-2" /> Generate
              </Button>
            </div>
          ))}
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeType}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-6 rounded-xl border border-fuchsia-500/30 bg-fuchsia-500/5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                Generating: {generationOptions.find(o => o.type === activeType)?.label}
              </h3>
              {isGenerating && <Loader2 className="size-5 text-fuchsia-400 animate-spin" />}
            </div>

            <div className="min-h-[120px] rounded-lg bg-background/50 border border-border/50 p-4">
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground space-y-2">
                  <Sparkles className="size-6 text-fuchsia-400 animate-pulse" />
                  <p className="text-sm animate-pulse">Gemini is writing...</p>
                </div>
              ) : (
                isEditing ? (
                  <textarea 
                    className="w-full h-32 bg-transparent resize-none focus:outline-none text-sm text-foreground custom-scrollbar"
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                    autoFocus
                  />
                ) : (
                  <p className="text-sm text-foreground whitespace-pre-wrap">{suggestion}</p>
                )
              )}
            </div>

            {!isGenerating && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleReject} className="text-destructive hover:text-destructive hover:bg-destructive/10">
                    <X className="size-4 mr-1.5" /> Reject
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleGenerate(activeType)} className="text-indigo-400 hover:text-indigo-300">
                    <RefreshCw className="size-4 mr-1.5" /> Regenerate
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)}>
                    {isEditing ? <><Save className="size-4 mr-1.5" /> Stop Editing</> : <><Edit2 className="size-4 mr-1.5" /> Edit</>}
                  </Button>
                </div>
                
                <Button 
                  onClick={handleAccept} 
                  className="bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/20"
                >
                  <Check className="size-4 mr-1.5" /> Accept
                </Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
