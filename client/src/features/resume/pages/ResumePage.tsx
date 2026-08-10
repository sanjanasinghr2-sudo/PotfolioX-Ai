import { useEffect, useState } from 'react';
import { ResumeUploadArea } from '../components/ResumeUploadArea';
import { ResumeHistory } from '../components/ResumeHistory';
import { ParsedResumeForm } from '../components/ParsedResumeForm';
import { ResumeAnalyticsDashboard } from '../components/ResumeAnalyticsDashboard';
import { AIContentGenerator } from '../components/AIContentGenerator';
import { resumeApi, type Resume, type IParsedResumeData, type IResumeAnalysis } from '../api/resume.api';

export function ResumePage() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Parsing states
  const [isParsingId, setIsParsingId] = useState<string | null>(null);
  const [parsedData, setParsedData] = useState<IParsedResumeData | null>(null);
  const [activeResumeId, setActiveResumeId] = useState<string | null>(null);
  const [isSavingParsed, setIsSavingParsed] = useState(false);

  // Analytics states
  const [isAnalyzingId, setIsAnalyzingId] = useState<string | null>(null);
  const [analysisData, setAnalysisData] = useState<IResumeAnalysis | null>(null);

  const fetchResumes = async () => {
    setIsLoading(true);
    try {
      const response = await resumeApi.getResumes();
      if (response.data) {
        setResumes(response.data.resumes);
      }
    } catch (error) {
      console.error('Failed to fetch resumes', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleParseClick = async (id: string) => {
    setIsParsingId(id);
    setActiveResumeId(id);
    try {
      const response = await resumeApi.parseResume(id);
      if (response.data) {
        setParsedData(response.data.parsedData);
      }
    } catch (error) {
      console.error('Failed to parse resume', error);
    } finally {
      setIsParsingId(null);
    }
  };

  const handleSaveParsed = async (data: IParsedResumeData) => {
    if (!activeResumeId) return;
    setIsSavingParsed(true);
    try {
      await resumeApi.saveParsedResume(activeResumeId, data);
      setParsedData(null);
      setActiveResumeId(null);
      fetchResumes();
    } catch (error) {
      console.error('Failed to save parsed data', error);
    } finally {
      setIsSavingParsed(false);
    }
  };

  const handleCancelParse = () => {
    setParsedData(null);
    setActiveResumeId(null);
  };

  const handleAnalyzeClick = async (id: string) => {
    setIsAnalyzingId(id);
    try {
      const response = await resumeApi.analyzeResume(id);
      if (response.data) {
        setAnalysisData(response.data.analysis);
      }
    } catch (error) {
      console.error('Failed to analyze resume', error);
    } finally {
      setIsAnalyzingId(null);
    }
  };

  const activeResume = resumes.find(r => r.status === 'active');

  if (analysisData) {
    return (
      <div className="max-w-6xl mx-auto">
        <ResumeAnalyticsDashboard analysis={analysisData} onBack={() => setAnalysisData(null)} />
      </div>
    );
  }

  if (parsedData) {
    return (
      <div className="max-w-4xl mx-auto animate-fade-in pb-10">
        <ParsedResumeForm
          initialData={parsedData}
          onSave={handleSaveParsed}
          onCancel={handleCancelParse}
          isSaving={isSavingParsed}
        />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Resume Management</h1>
        <p className="text-muted-foreground mt-2">
          Upload and manage your resumes. Our AI will analyze them for ATS compatibility and portfolio generation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <ResumeUploadArea onUploadSuccess={fetchResumes} />
        <ResumeHistory
          resumes={resumes}
          isLoading={isLoading}
          onDeleteSuccess={fetchResumes}
          onParseClick={handleParseClick}
          isParsingId={isParsingId}
          onAnalyzeClick={handleAnalyzeClick}
          isAnalyzingId={isAnalyzingId}
        />
      </div>

      {activeResume && activeResume.parsedData && (
        <AIContentGenerator 
          resumeId={activeResume._id} 
          onAccept={(type, content) => {
            // For now, we log it. This would ideally be saved to a Portfolio profile model.
            console.log(`Accepted ${type}:`, content);
            // Example: trigger a toast notification here
          }} 
        />
      )}
    </div>
  );
}
