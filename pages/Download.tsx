import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Download as DownloadIcon, CheckCircle2, FileVideo, ExternalLink, RefreshCw } from 'lucide-react';
import Button from '../components/Button';

interface LocationState {
  metadata: {
    title: string;
    thumbnail: string;
    platform: string;
  };
  token: string;
  realDownloadUrl?: string;
}

const Download: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState;

  useEffect(() => {
    if (!state?.token) {
      navigate('/');
    }
  }, [state, navigate]);

  const handleDownload = () => {
    if (state.realDownloadUrl) {
      // Create a temporary anchor to force download
      const link = document.createElement('a');
      link.href = state.realDownloadUrl;
      link.download = state.metadata.title || 'video.mp4';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert("Error: Link expired.");
    }
  };

  if (!state) return null;

  return (
    <div className="flex flex-col h-full px-4 pt-10 pb-8 animate-in slide-in-from-bottom-8 duration-500">
      
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary-glow/20 to-accent/20 text-primary mb-4 ring-1 ring-white/10 shadow-[0_0_30px_rgba(139,92,246,0.3)] backdrop-blur-sm animate-float">
            <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Success!</h1>
        <p className="text-text-muted text-sm">Your media is ready for extraction.</p>
      </div>

      {/* File Card */}
      <div className="bg-surface/60 backdrop-blur-md rounded-3xl overflow-hidden border border-white/5 shadow-2xl mb-8 group">
        <div className="relative aspect-video bg-black/50 overflow-hidden">
             <img src={state.metadata.thumbnail} alt="thumbnail" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
             
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-xl group-hover:scale-110 transition-transform">
                    <FileVideo className="w-7 h-7 text-white drop-shadow-md" />
                </div>
             </div>

             <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                <span className="text-[10px] bg-black/60 backdrop-blur-sm text-white px-2 py-1 rounded-md border border-white/10 uppercase tracking-wider font-bold shadow-lg">
                    {state.metadata.platform}
                </span>
             </div>
        </div>

        <div className="p-5 space-y-5">
            <div>
                <h3 className="text-white font-medium line-clamp-2 leading-snug text-lg">{state.metadata.title}</h3>
                <p className="text-xs text-text-muted mt-1">Ready to save to device storage</p>
            </div>

            <div className="space-y-3 pt-2">
                <Button onClick={handleDownload} fullWidth className="shadow-primary/30 bg-gradient-to-r from-primary to-accent hover:opacity-90">
                    <DownloadIcon className="w-5 h-5 mr-2" /> Save to Device
                </Button>
                
                <a 
                  href={state.realDownloadUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <Button variant="secondary" fullWidth className="text-xs">
                      <ExternalLink className="w-3.5 h-3.5 mr-2" /> Open in Browser
                  </Button>
                </a>
            </div>
        </div>
      </div>

      <div className="mt-auto text-center">
         <Button variant="outline" onClick={() => navigate('/')} className="mx-auto text-xs py-2 px-6 h-auto rounded-full border-dashed border-text-muted/30 text-text-muted hover:text-white hover:border-white/50">
            <RefreshCw className="w-3 h-3 mr-2" />
            Convert Another
         </Button>
      </div>

    </div>
  );
};

export default Download;