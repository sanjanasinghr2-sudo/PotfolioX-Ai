import { useEffect, useState } from 'react';
import { portfolioApi } from '../api/portfolio.api';
import { usePortfolioStore } from '@/store/portfolioStore';
import { BuilderSidebar } from '../components/BuilderSidebar';
import { BuilderPreview } from '../components/BuilderPreview';
import { PublishModal } from '../components/PublishModal';
import { ResumeUploadStep } from '../components/ResumeUploadStep';
import { Premium3DPortfolio } from './Premium3DPortfolio';
import { Loader2, ArrowLeft, Save, Globe, UploadCloud, Box, Layout, Eye, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants';

export function PortfolioBuilderPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [isUploadMode, setIsUploadMode] = useState(false);
  const [viewMode, setViewMode] = useState<'3d' | 'canvas'>('3d');
  
  const { portfolio, setInitialPortfolio, updateTheme } = usePortfolioStore();

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const res = await portfolioApi.getMyPortfolio();
        if (res?.data?.portfolio) {
          setInitialPortfolio(res.data.portfolio);
          setIsUploadMode(false);
        } else {
          setIsUploadMode(true);
        }
      } catch (error) {
        console.error('Failed to load portfolio from server', error);
        // Default to upload mode if no portfolio exists or backend fails
        setIsUploadMode(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPortfolio();
  }, [setInitialPortfolio]);

  // Auto-Save Effect
  useEffect(() => {
    if (!portfolio || isLoading || isUploadMode) return;

    const timer = setTimeout(async () => {
      setIsSaving(true);
      try {
        await portfolioApi.savePortfolio({
          theme: portfolio.theme,
          sections: portfolio.sections,
          isPublished: portfolio.isPublished,
        });
      } catch (error) {
        console.error('Auto-save failed', error);
      } finally {
        setIsSaving(false);
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [portfolio, isLoading, isUploadMode]);

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-950 text-white">
        <div className="text-center space-y-4">
          <Loader2 className="size-8 text-indigo-400 animate-spin mx-auto" />
          <p className="text-slate-400 animate-pulse text-sm">Initializing 3D Engine...</p>
        </div>
      </div>
    );
  }

  // STEP 1: Upload Resume Screen on Builder Route
  if (isUploadMode || !portfolio) {
    return (
      <div className="h-screen w-screen flex flex-col bg-slate-950 text-white">
        {/* Minimal header */}
        <header className="h-16 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur flex items-center justify-between px-6 shrink-0 z-50">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon-sm" onClick={() => navigate(ROUTES.DASHBOARD)} className="text-slate-300 hover:text-white">
              <ArrowLeft className="size-4" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-500/10 border border-indigo-500/30 rounded-lg flex items-center justify-center text-indigo-400">
                <Globe className="size-4" />
              </div>
              <span className="font-bold text-white tracking-tight">PortfoliX AI Builder</span>
            </div>
          </div>

          {portfolio && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsUploadMode(false)}
              className="border-slate-700 text-slate-300 hover:bg-slate-900"
            >
              Back to Current Portfolio
            </Button>
          )}
        </header>

        <div className="flex-1 overflow-y-auto">
          <ResumeUploadStep onPortfolioGenerated={() => setIsUploadMode(false)} />
        </div>
      </div>
    );
  }

  // STEP 2: Interactive 3D Portfolio Builder Workspace
  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-slate-950 text-white font-sans">
      {/* Top Navigation Bar */}
      <header className="h-16 border-b border-slate-800/80 bg-slate-950/95 backdrop-blur flex items-center justify-between px-4 sm:px-6 shrink-0 z-50">
        
        {/* Left Section */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon-sm" onClick={() => navigate(ROUTES.DASHBOARD)} className="text-slate-400 hover:text-white">
            <ArrowLeft className="size-4" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <Sparkles className="size-4" />
            </div>
            <span className="font-extrabold hidden sm:inline-block tracking-tight text-white">PortfoliX 3D Engine</span>
          </div>
        </div>

        {/* Center Section: View Mode Switcher */}
        <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              viewMode === '3d'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Box className="size-3.5" /> 3D Web Experience
          </button>
          <button
            type="button"
            onClick={() => setViewMode('canvas')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              viewMode === 'canvas'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layout className="size-3.5" /> 2D Canvas Editor
          </button>
        </div>

        {/* Right Section: Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 mr-2">
            {isSaving ? (
              <><Loader2 className="size-3 animate-spin text-indigo-400" /> Saving...</>
            ) : (
              <><Save className="size-3 text-emerald-400" /> Auto-Saved</>
            )}
          </div>

          {/* Theme Preset Selector */}
          <select
            value={portfolio.theme.preset || 'Cyberpunk'}
            onChange={(e) => updateTheme({ preset: e.target.value })}
            className="hidden sm:block bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
          >
            <option value="Cyberpunk">Cyberpunk Neon</option>
            <option value="Space">Space Galaxy</option>
            <option value="Glassmorphism">Glassmorphism</option>
            <option value="Luxury">Luxury Gold</option>
            <option value="Minimal">Minimal Modern</option>
          </select>

          {/* Upload New Resume CTA */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsUploadMode(true)}
            className="border-indigo-500/40 text-indigo-300 hover:bg-indigo-950 text-xs font-semibold flex items-center gap-1.5"
          >
            <UploadCloud className="size-3.5" /> Upload New Resume
          </Button>

          {/* Fullscreen 3D View */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.open('/3d-portfolio', '_blank')}
            className="hidden lg:flex border-slate-800 text-slate-300 hover:bg-slate-900 text-xs font-semibold items-center gap-1.5"
          >
            <Eye className="size-3.5" /> Fullscreen 3D
          </Button>

          <Button 
            size="sm" 
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-lg shadow-indigo-600/20 text-xs"
            onClick={() => setIsPublishModalOpen(true)}
          >
            Publish
          </Button>
        </div>
      </header>

      {/* Main Viewport */}
      <div className="flex-1 flex overflow-hidden relative">
        {viewMode === '3d' ? (
          <div className="w-full h-full relative">
            <Premium3DPortfolio isEmbedded={true} />
            
            {/* Sidebar toggle drawer inside 3D mode */}
            <div className="absolute top-4 right-4 z-40">
              <button
                onClick={() => setViewMode('canvas')}
                className="px-4 py-2 rounded-2xl bg-black/70 backdrop-blur-xl border border-white/20 text-white text-xs font-bold shadow-2xl flex items-center gap-2 hover:bg-white/20 transition-all"
              >
                <Layout className="size-4 text-indigo-400" /> Customize Sections in Canvas Editor
              </button>
            </div>
          </div>
        ) : (
          <>
            <BuilderSidebar />
            <BuilderPreview />
          </>
        )}
      </div>

      <PublishModal isOpen={isPublishModalOpen} onClose={() => setIsPublishModalOpen(false)} />
    </div>
  );
}
