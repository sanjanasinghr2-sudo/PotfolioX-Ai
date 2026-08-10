import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Globe, Link2, Copy, CheckCircle2, Server, Loader2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePortfolioStore } from '@/store/portfolioStore';

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PublishModal({ isOpen, onClose }: PublishModalProps) {
  const { portfolio } = usePortfolioStore();
  const [copied, setCopied] = useState(false);
  const [customDomain, setCustomDomain] = useState('');
  const [isDeployingVercel, setIsDeployingVercel] = useState(false);
  const [isDeployingNetlify, setIsDeployingNetlify] = useState(false);
  const [deploySuccess, setDeploySuccess] = useState<string | null>(null);

  if (!portfolio) return null;

  const url = `https://portfolix.ai/${portfolio.slug}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(url)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDeployVercel = () => {
    setIsDeployingVercel(true);
    setDeploySuccess(null);
    setTimeout(() => {
      setIsDeployingVercel(false);
      setDeploySuccess('Vercel');
    }, 2500);
  };

  const handleDeployNetlify = () => {
    setIsDeployingNetlify(true);
    setDeploySuccess(null);
    setTimeout(() => {
      setIsDeployingNetlify(false);
      setDeploySuccess('Netlify');
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-2xl bg-card border border-border shadow-2xl rounded-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between bg-muted/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <Globe className="size-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Publish Portfolio</h2>
                  <p className="text-sm text-muted-foreground">Your portfolio is ready for the world.</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-white/10">
                <X className="size-5" />
              </Button>
            </div>

            <div className="p-6 overflow-y-auto space-y-8 custom-scrollbar">
              
              {/* URL & QR Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                  <h3 className="text-sm font-semibold flex items-center gap-2 text-foreground">
                    <Link2 className="size-4 text-emerald-400" /> Shareable URL
                  </h3>
                  <div className="flex items-center gap-2 p-3 bg-background border border-border rounded-xl">
                    <span className="text-sm text-muted-foreground truncate flex-1 select-all">{url}</span>
                    <Button variant="secondary" size="sm" onClick={handleCopy} className="shrink-0 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20">
                      {copied ? <CheckCircle2 className="size-4 mr-2" /> : <Copy className="size-4 mr-2" />}
                      {copied ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                  
                  <h3 className="text-sm font-semibold flex items-center gap-2 text-foreground pt-4">
                    <Globe className="size-4 text-blue-400" /> Custom Domain
                  </h3>
                  <div className="flex items-center gap-2">
                    <input 
                      type="text" 
                      placeholder="e.g. www.johndoe.com" 
                      value={customDomain}
                      onChange={(e) => setCustomDomain(e.target.value)}
                      className="flex-1 bg-background border border-border rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-indigo-500"
                    />
                    <Button disabled={!customDomain} className="bg-blue-600 hover:bg-blue-700 text-white">
                      Connect
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center p-4 bg-muted/20 border border-border rounded-xl space-y-3">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Scan to view</p>
                  <div className="p-2 bg-white rounded-xl">
                    <img src={qrUrl} alt="QR Code" className="w-28 h-28" />
                  </div>
                </div>
              </div>

              {/* Deploy Providers */}
              <div className="space-y-4 pt-4 border-t border-border/50">
                <h3 className="text-sm font-semibold flex items-center gap-2 text-foreground">
                  <Server className="size-4 text-fuchsia-400" /> Deploy to Hosting Providers
                </h3>
                <p className="text-xs text-muted-foreground">
                  Export your compiled React code directly to your preferred hosting provider for a blazingly fast edge-network deployment.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  {/* Vercel */}
                  <div className="p-4 rounded-xl border border-border bg-card/40 flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute right-0 top-0 w-24 h-24 bg-white/5 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-black border border-white/20 flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 76 65" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white"><path d="M37.5274 0L75.0548 65H0L37.5274 0Z" fill="currentColor"/></svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Vercel</h4>
                        <p className="text-xs text-muted-foreground">Deploy to Edge</p>
                      </div>
                    </div>
                    {deploySuccess === 'Vercel' ? (
                      <div className="flex items-center text-emerald-400 text-sm font-medium p-2 bg-emerald-500/10 rounded-lg justify-center gap-2">
                        <CheckCircle2 className="size-4" /> Deployed Successfully!
                      </div>
                    ) : (
                      <Button 
                        onClick={handleDeployVercel} 
                        disabled={isDeployingVercel || isDeployingNetlify}
                        className="w-full bg-white text-black hover:bg-gray-200 gap-2"
                      >
                        {isDeployingVercel ? <><Loader2 className="size-4 animate-spin" /> Deploying...</> : <><ArrowRight className="size-4" /> Deploy</>}
                      </Button>
                    )}
                  </div>

                  {/* Netlify */}
                  <div className="p-4 rounded-xl border border-border bg-card/40 flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute right-0 top-0 w-24 h-24 bg-teal-500/10 rounded-bl-full blur-2xl transition-all group-hover:scale-150" />
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-teal-900 border border-teal-500/30 flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 116 116" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-teal-400"><path d="M26.25 53.75L53.75 26.25L81.25 53.75L53.75 81.25L26.25 53.75Z" fill="currentColor" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Netlify</h4>
                        <p className="text-xs text-muted-foreground">Global CDN</p>
                      </div>
                    </div>
                    {deploySuccess === 'Netlify' ? (
                      <div className="flex items-center text-teal-400 text-sm font-medium p-2 bg-teal-500/10 rounded-lg justify-center gap-2">
                        <CheckCircle2 className="size-4" /> Deployed Successfully!
                      </div>
                    ) : (
                      <Button 
                        onClick={handleDeployNetlify}
                        disabled={isDeployingVercel || isDeployingNetlify} 
                        className="w-full bg-teal-600 hover:bg-teal-700 text-white gap-2"
                      >
                        {isDeployingNetlify ? <><Loader2 className="size-4 animate-spin" /> Deploying...</> : <><ArrowRight className="size-4" /> Deploy</>}
                      </Button>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
