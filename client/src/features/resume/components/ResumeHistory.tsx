import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { FileText, MoreVertical, Trash2, Download, AlertCircle, File, Loader2, Sparkles, CheckCircle2, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { resumeApi, type Resume } from '../api/resume.api';

interface ResumeHistoryProps {
  resumes: Resume[];
  isLoading: boolean;
  onDeleteSuccess: () => void;
  onParseClick: (id: string) => void;
  isParsingId: string | null;
  onAnalyzeClick: (id: string) => void;
  isAnalyzingId: string | null;
}

export function ResumeHistory({ resumes, isLoading, onDeleteSuccess, onParseClick, isParsingId, onAnalyzeClick, isAnalyzingId }: ResumeHistoryProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await resumeApi.deleteResume(id);
      onDeleteSuccess();
    } catch (error) {
      console.error('Failed to delete resume', error);
      // In a real app, show a toast here
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="glass-card rounded-2xl p-8 flex items-center justify-center min-h-[300px]">
        <Loader2 className="size-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Resume History</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your uploaded resumes and check their ATS scores.
          </p>
        </div>
      </div>

      {resumes.length === 0 ? (
        <div className="text-center py-12 px-4 rounded-xl border border-dashed border-border bg-card/30">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4 text-muted-foreground">
            <FileText className="size-6" />
          </div>
          <h3 className="text-sm font-medium">No resumes uploaded</h3>
          <p className="text-xs text-muted-foreground mt-1">
            Upload your first resume to get started with ATS analysis.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {resumes.map((resume) => (
            <div
              key={resume._id}
              className={`p-4 rounded-xl border transition-all ${
                resume.status === 'active'
                  ? 'border-primary/30 bg-primary/5 shadow-sm shadow-primary/5'
                  : 'border-border bg-card/30 hover:border-border/80 hover:bg-card/50'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    resume.status === 'active' ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {resume.format === 'pdf' ? <FileText className="size-5" /> : <File className="size-5" />}
                </div>

                <div className="flex-1 min-w-0 pt-0.5">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium truncate text-foreground">
                      {resume.originalName}
                    </p>
                    {resume.status === 'active' && (
                      <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-[10px] font-medium tracking-wide uppercase">
                        Active
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                    <span>{(resume.size / (1024 * 1024)).toFixed(2)} MB</span>
                    <span>•</span>
                    <span>Uploaded {formatDistanceToNow(new Date(resume.createdAt), { addSuffix: true })}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {resume.atsScore !== undefined ? (
                    <div className="text-right mr-2">
                      <p className="text-xs text-muted-foreground">ATS Score</p>
                      <p
                        className={`text-sm font-bold ${
                          resume.atsScore >= 80
                            ? 'text-emerald-400'
                            : resume.atsScore >= 60
                            ? 'text-yellow-400'
                            : 'text-orange-400'
                        }`}
                      >
                        {resume.atsScore}%
                      </p>
                    </div>
                  ) : (
                    <div className="text-right mr-2">
                      <p className="text-xs text-muted-foreground">ATS Score</p>
                      <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                        <AlertCircle className="size-3" /> Pending
                      </p>
                    </div>
                  )}

                  {resume.status === 'active' && !resume.parsedData && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="mr-2 text-indigo-400 border-indigo-400/30 hover:bg-indigo-400/10"
                      onClick={() => onParseClick(resume._id)}
                      disabled={isParsingId === resume._id}
                    >
                      {isParsingId === resume._id ? (
                        <Loader2 className="size-4 mr-2 animate-spin" />
                      ) : (
                        <Sparkles className="size-4 mr-2" />
                      )}
                      Parse with AI
                    </Button>
                  )}
                  {resume.parsedData && (
                    <div className="mr-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium flex items-center">
                      <CheckCircle2 className="size-3 mr-1" /> Parsed
                    </div>
                  )}
                  
                  {resume.status === 'active' && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="mr-2 text-fuchsia-400 border-fuchsia-400/30 hover:bg-fuchsia-400/10"
                      onClick={() => onAnalyzeClick(resume._id)}
                      disabled={isAnalyzingId === resume._id}
                    >
                      {isAnalyzingId === resume._id ? (
                        <Loader2 className="size-4 mr-2 animate-spin" />
                      ) : (
                        <BarChart3 className="size-4 mr-2" />
                      )}
                      Analyze
                    </Button>
                  )}

                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <Button variant="ghost" size="icon-sm">
                        <MoreVertical className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <a href={resume.url} target="_blank" rel="noopener noreferrer" className="cursor-pointer flex items-center gap-2">
                          <Download className="size-4" />
                          Download
                        </a>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive focus:text-destructive cursor-pointer"
                        disabled={deletingId === resume._id}
                        onClick={() => handleDelete(resume._id)}
                      >
                        {deletingId === resume._id ? (
                          <Loader2 className="size-4 mr-2 animate-spin" />
                        ) : (
                          <Trash2 className="size-4 mr-2" />
                        )}
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
