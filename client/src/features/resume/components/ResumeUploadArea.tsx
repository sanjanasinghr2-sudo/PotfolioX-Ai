import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File, FileText, AlertCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { resumeApi } from '../api/resume.api';

interface ResumeUploadAreaProps {
  onUploadSuccess: () => void;
}

export function ResumeUploadArea({ onUploadSuccess }: ResumeUploadAreaProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive, isDragReject, fileRejections } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc'],
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    maxFiles: 1,
  });

  // Handle rejections
  if (fileRejections.length > 0 && !error) {
    const rejection = fileRejections[0];
    if (rejection.errors[0]?.code === 'file-too-large') {
      setError('File is larger than 5MB');
    } else if (rejection.errors[0]?.code === 'file-invalid-type') {
      setError('Only PDF and DOCX files are supported');
    } else {
      setError('Invalid file');
    }
  }

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setProgress(0);
    setError(null);

    try {
      await resumeApi.uploadResume(file, (progressEvent) => {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / (progressEvent.total || 1));
        setProgress(percentCompleted);
      });

      setFile(null);
      setProgress(0);
      onUploadSuccess();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload resume. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-8 space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">Upload Resume</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Upload your latest resume in PDF or DOCX format (max 5MB).
        </p>
      </div>

      {!file ? (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
            isDragActive ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-card/50'
          } ${isDragReject || error ? 'border-destructive bg-destructive/5' : ''}`}
        >
          <input {...getInputProps()} />
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
            <UploadCloud className="size-8" />
          </div>
          <p className="text-lg font-medium">
            {isDragActive ? 'Drop your resume here' : 'Drag & drop your resume'}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            or click to browse from your computer
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card/30 p-4 relative animate-fade-in">
          <Button
            variant="ghost"
            size="icon-sm"
            className="absolute top-2 right-2 text-muted-foreground hover:text-destructive"
            onClick={() => setFile(null)}
            disabled={uploading}
          >
            <X className="size-4" />
          </Button>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
              {file.name.endsWith('.pdf') ? <FileText className="size-6" /> : <File className="size-6" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{file.name}</p>
              <p className="text-xs text-muted-foreground">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
            </div>
          </div>

          {uploading && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span>Uploading...</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {!uploading && (
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setFile(null)}>Cancel</Button>
              <Button onClick={handleUpload}>
                Upload & Process
              </Button>
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 p-3 rounded-lg animate-fade-in">
          <AlertCircle className="size-4 shrink-0" />
          <p>{error}</p>
        </div>
      )}
    </div>
  );
}
