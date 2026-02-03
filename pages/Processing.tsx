import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Loader2, AlertCircle, Sparkles } from 'lucide-react';
import { analyzeUrl, getDevToken } from '../services/mockBackend';
import Button from '../components/Button';
import { SupportedPlatform } from '../types';

const Processing: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const url = searchParams.get('url');
  const platformHint = searchParams.get('platform') as SupportedPlatform | undefined;
  
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const processLink = async () => {
      if (!url) {
        setError("No URL provided");
        return;
      }

      try {
        const data = await analyzeUrl(url); // Platform hint removed, let auto-detect or generic work
        if (mounted) {
          const devToken = getDevToken();
          
          navigate('/download', { 
            state: { 
              metadata: {
                title: data.title,
                thumbnail: data.thumbnail,
                platform: data.platform,
              },
              sessionId: data.session_id,
              token: devToken,
              realDownloadUrl: data.downloadUrl
            } 
          });
        }
      } catch (err: any) {
        if (mounted) {
          setError(err.message || "Failed to analyze video. Please try again.");
        }
      }
    };

    processLink();

    return () => { mounted = false; };
  }, [url, navigate]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-6 text-center space-y-6 animate-in zoom-in-95">
        <div className="w-20 h-20 bg-red-500/10 rounded-3xl flex items-center justify-center mb-2 ring-1 ring-red-500/20">
          <AlertCircle className="w-10 h-10 text-red-500" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white mb-2">Extraction Failed</h2>
          <p className="text-text-muted text-sm">{error}</p>
        </div>
        <Button onClick={() => navigate('/')} variant="secondary" fullWidth>
          Try Another Link
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center space-y-10 animate-in fade-in duration-500 relative">
      
      {/* Animation Core */}
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse"></div>
        <div className="relative z-10 w-24 h-24 rounded-full bg-surface border border-white/10 flex items-center justify-center shadow-2xl shadow-primary/20">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <div className="absolute inset-0 rounded-full border-t-2 border-accent animate-spin-slow opacity-50"></div>
        </div>
        <Sparkles className="absolute -top-4 -right-4 w-6 h-6 text-accent animate-bounce text-yellow-300" />
      </div>
      
      <div className="space-y-3 z-10">
        <h2 className="text-2xl font-bold text-white tracking-tight">Extracting Stream...</h2>
        <p className="text-text-muted text-sm max-w-[250px] mx-auto">
          CyDownloader is bypassing restrictions and preparing your file.
        </p>
      </div>

      <div className="w-full max-w-xs space-y-2 z-10">
        <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary to-accent w-2/3 animate-[pulse_1s_ease-in-out_infinite] rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)]"></div>
        </div>
        <div className="flex justify-between text-[10px] text-text-muted font-mono uppercase tracking-wider">
          <span>Connecting</span>
          <span>Decrypting</span>
          <span>Finalizing</span>
        </div>
      </div>
    </div>
  );
};

export default Processing;