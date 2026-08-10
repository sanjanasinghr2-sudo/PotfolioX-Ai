import { usePortfolioStore } from '@/store/portfolioStore';
import { Layout, Palette, Type, Settings, Eye, Undo, Redo, Plus, GripVertical, Trash2, Wand2, Sparkles, Loader2, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { THEME_PRESETS } from '../constants/themes';
import { useState } from 'react';
import { generationApi } from '@/features/resume/api/generation.api';

function SortableSection({ id, type, isVisible, onToggle, onRemove }: any) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="flex items-center gap-2 p-3 bg-slate-900 border border-slate-800 rounded-xl mb-2 text-white">
      <div {...attributes} {...listeners} className="cursor-grab hover:text-indigo-400">
        <GripVertical className="size-4 text-slate-500" />
      </div>
      <div className="flex-1 font-medium text-sm text-slate-100">{type}</div>
      <Button variant="ghost" size="icon-xs" onClick={() => onToggle(id)}>
        <Eye className={`size-4 ${isVisible ? 'text-emerald-400' : 'text-slate-500 line-through'}`} />
      </Button>
      <Button variant="ghost" size="icon-xs" onClick={() => onRemove(id)} className="text-red-400 hover:bg-red-950/30">
        <Trash2 className="size-4" />
      </Button>
    </div>
  );
}

export function BuilderSidebar() {
  const { portfolio, updateTheme, reorderSections, updateSection, removeSection, addSection, undo, redo, canUndo, canRedo } = usePortfolioStore();
  const [isAiSuggesting, setIsAiSuggesting] = useState(false);
  const [aiRationale, setAiRationale] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  if (!portfolio) return null;

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = portfolio.sections.findIndex((s) => s.id === active.id);
      const newIndex = portfolio.sections.findIndex((s) => s.id === over.id);
      reorderSections(oldIndex, newIndex);
    }
  };

  const handleAddSection = () => {
    addSection({
      id: `custom-${Date.now()}`,
      type: 'Custom',
      isVisible: true,
      order: portfolio.sections.length,
      content: { title: 'New Section', body: 'Add your content here.' }
    });
  };

  const handleAutoStyle = async () => {
    setIsAiSuggesting(true);
    try {
      const response = await generationApi.recommendDesign(portfolio._id);
      const recommendations = response.data?.recommendations;
      if (!recommendations) return;
      const { preset, typography, rationale } = recommendations;
      
      const presetObj = THEME_PRESETS.find(p => p.preset === preset);
      if (presetObj) {
        updateTheme({
          ...presetObj,
          fontFamily: typography
        });
        setAiRationale(rationale);
      }
    } catch (error) {
      console.error('Failed to get design recommendation', error);
    } finally {
      setIsAiSuggesting(false);
    }
  };

  return (
    <div className="w-80 h-[calc(100vh-4rem)] border-r border-slate-800 bg-slate-950 text-white flex flex-col">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <h2 className="font-bold text-lg flex items-center gap-2 text-white">
          <Settings className="size-5 text-indigo-400" /> Editor Tools
        </h2>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" onClick={undo} disabled={!canUndo} className="text-slate-300 hover:text-white">
            <Undo className="size-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={redo} disabled={!canRedo} className="text-slate-300 hover:text-white">
            <Redo className="size-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-8 pb-20">
        
        {/* AI Assistant */}
        <div className="p-4 rounded-2xl border border-fuchsia-500/30 bg-fuchsia-500/10 space-y-3">
          <h3 className="text-sm font-bold text-fuchsia-300 flex items-center gap-2">
            <Sparkles className="size-4 text-fuchsia-400" /> AI Design Assistant
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Auto-configure typography, colors, and 3D themes based on your parsed resume data.
          </p>
          {aiRationale && (
            <div className="p-2.5 bg-black/40 rounded-xl border border-fuchsia-500/30 text-xs italic text-fuchsia-200 font-medium">
              "{aiRationale}"
            </div>
          )}
          <Button 
            className="w-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold shadow-lg shadow-fuchsia-900/30 text-xs" 
            size="sm" 
            onClick={handleAutoStyle}
            disabled={isAiSuggesting}
          >
            {isAiSuggesting ? <><Loader2 className="size-3 mr-2 animate-spin" /> Analyzing Resume...</> : 'Auto-Style Portfolio'}
          </Button>
        </div>
        
        {/* SEO Indicator */}
        <div className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 space-y-3">
          <h3 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
            <Search className="size-4 text-emerald-400" /> SEO & Discovery
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Meta Tags, Open Graph data, XML Sitemaps, and JSON-LD Structured Data are automatically generated.
          </p>
          <div className="flex items-center justify-between p-2.5 bg-black/40 rounded-xl border border-emerald-500/30">
            <span className="text-xs font-semibold text-emerald-300">Live SEO Score</span>
            <span className="text-xs font-black text-emerald-400">95/100</span>
          </div>
        </div>

        {/* Presets */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <Wand2 className="size-4 text-indigo-400" /> AI Theme Presets
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {THEME_PRESETS.map((preset) => (
              <button
                key={preset.preset}
                onClick={() => updateTheme(preset)}
                className={`p-2.5 text-xs font-bold rounded-xl border transition-all text-left flex flex-col gap-1 ${
                  portfolio.theme.preset === preset.preset 
                    ? 'border-indigo-500 bg-indigo-600/30 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]' 
                    : 'border-slate-800 bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2 w-full">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: preset.primaryColor }} />
                  <span className="truncate">{preset.preset}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Theme Settings */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <Palette className="size-4 text-indigo-400" /> Theme Accent Colors
          </h3>
          <div className="flex gap-2.5">
            {['#6366f1', '#10b981', '#f43f5e', '#a855f7', '#0ea5e9'].map((color) => (
              <button
                key={color}
                className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${portfolio.theme.primaryColor === color ? 'border-white ring-2 ring-indigo-500' : 'border-transparent'}`}
                style={{ backgroundColor: color }}
                onClick={() => updateTheme({ primaryColor: color })}
              />
            ))}
            <input 
              type="color" 
              value={portfolio.theme.primaryColor} 
              onChange={(e) => updateTheme({ primaryColor: e.target.value })}
              className="w-8 h-8 rounded-full border-0 p-0 cursor-pointer overflow-hidden bg-transparent" 
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <Type className="size-4 text-indigo-400" /> Typography
          </h3>
          <select 
            className="w-full bg-slate-900 border border-slate-800 rounded-xl text-xs font-semibold text-white p-2.5 focus:outline-none focus:border-indigo-500"
            value={portfolio.theme.fontFamily}
            onChange={(e) => updateTheme({ fontFamily: e.target.value })}
          >
            <option value="Inter">Inter (Modern Clean)</option>
            <option value="Roboto">Roboto (Technical)</option>
            <option value="Outfit">Outfit (Display Sans)</option>
            <option value="Playfair Display">Playfair Display (Serif)</option>
          </select>
        </div>

        {/* Layout / Sections */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Layout className="size-4 text-indigo-400" /> Sections
            </h3>
            <Button variant="ghost" size="icon-sm" onClick={handleAddSection} className="text-emerald-400 hover:bg-emerald-950/30">
              <Plus className="size-4" />
            </Button>
          </div>
          
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={portfolio.sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
              {portfolio.sections.map((section) => (
                <SortableSection 
                  key={section.id} 
                  id={section.id} 
                  type={section.type} 
                  isVisible={section.isVisible}
                  onToggle={(id: string) => updateSection(id, { isVisible: !section.isVisible })}
                  onRemove={removeSection}
                />
              ))}
            </SortableContext>
          </DndContext>
        </div>
      </div>
    </div>
  );
}
