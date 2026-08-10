import { useState } from 'react';
import type { IParsedResumeData } from '../api/resume.api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Plus, Trash2, CheckCircle } from 'lucide-react';

interface ParsedResumeFormProps {
  initialData: IParsedResumeData;
  onSave: (data: IParsedResumeData) => void;
  onCancel: () => void;
  isSaving: boolean;
}

export function ParsedResumeForm({ initialData, onSave, onCancel, isSaving }: ParsedResumeFormProps) {
  const [data, setData] = useState<IParsedResumeData>(initialData);

  const handleChange = (field: keyof IParsedResumeData, value: any) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleArrayChange = (field: 'skills' | 'languages' | 'certifications' | 'achievements', index: number, value: string) => {
    const newArray = [...data[field]];
    newArray[index] = value;
    handleChange(field, newArray);
  };

  const addArrayItem = (field: 'skills' | 'languages' | 'certifications' | 'achievements') => {
    handleChange(field, [...data[field], '']);
  };

  const removeArrayItem = (field: 'skills' | 'languages' | 'certifications' | 'achievements', index: number) => {
    const newArray = [...data[field]];
    newArray.splice(index, 1);
    handleChange(field, newArray);
  };

  const updateNestedArray = (field: 'experience' | 'education' | 'projects', index: number, key: string, value: string) => {
    const newArray = [...data[field]];
    (newArray[index] as any)[key] = value;
    handleChange(field, newArray);
  };

  return (
    <div className="glass-card rounded-2xl p-8 space-y-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-gradient">Review Parsed Data</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Please verify and edit the information extracted by AI before saving.
        </p>
      </div>

      <div className="space-y-6">
        {/* Personal Info */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold border-b border-border/50 pb-2">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input value={data.name} onChange={(e) => handleChange('name', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={data.email} onChange={(e) => handleChange('email', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input value={data.phone} onChange={(e) => handleChange('phone', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>LinkedIn</Label>
              <Input value={data.linkedin} onChange={(e) => handleChange('linkedin', e.target.value)} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>GitHub</Label>
              <Input value={data.github} onChange={(e) => handleChange('github', e.target.value)} />
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold border-b border-border/50 pb-2">Experience</h3>
          {data.experience.map((exp, i) => (
            <div key={i} className="p-4 rounded-xl border border-border/40 bg-card/30 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input value={exp.role} onChange={(e) => updateNestedArray('experience', i, 'role', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Company</Label>
                  <Input value={exp.company} onChange={(e) => updateNestedArray('experience', i, 'company', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Duration</Label>
                  <Input value={exp.duration} onChange={(e) => updateNestedArray('experience', i, 'duration', e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <textarea
                  className="w-full flex min-h-[80px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  value={exp.description}
                  onChange={(e) => updateNestedArray('experience', i, 'description', e.target.value)}
                />
              </div>
            </div>
          ))}
        </section>

        {/* Simple String Arrays (Skills, Languages) */}
        {['skills', 'languages', 'certifications', 'achievements'].map((fieldKey) => {
          const key = fieldKey as 'skills' | 'languages' | 'certifications' | 'achievements';
          return (
            <section key={key} className="space-y-4">
              <div className="flex items-center justify-between border-b border-border/50 pb-2">
                <h3 className="text-lg font-semibold capitalize">{key}</h3>
                <Button variant="ghost" size="sm" onClick={() => addArrayItem(key)}>
                  <Plus className="size-4 mr-1" /> Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {data[key].map((item, i) => (
                  <div key={i} className="flex items-center gap-1 bg-card/50 border border-border rounded-lg p-1 pr-2">
                    <Input
                      className="h-8 border-0 bg-transparent min-w-[120px] focus-visible:ring-0 shadow-none"
                      value={item}
                      onChange={(e) => handleArrayChange(key, i, e.target.value)}
                    />
                    <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-destructive h-6 w-6 shrink-0" onClick={() => removeArrayItem(key, i)}>
                      <Trash2 className="size-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

      </div>

      <div className="flex justify-end gap-3 pt-6 border-t border-border/50">
        <Button variant="outline" onClick={onCancel} disabled={isSaving}>Cancel</Button>
        <Button onClick={() => onSave(data)} disabled={isSaving} className="bg-emerald-500 hover:bg-emerald-600 text-white border-0 shadow-lg shadow-emerald-500/20">
          {isSaving ? <><Loader2 className="size-4 mr-2 animate-spin" /> Saving...</> : <><CheckCircle className="size-4 mr-2" /> Approve & Save</>}
        </Button>
      </div>
    </div>
  );
}
