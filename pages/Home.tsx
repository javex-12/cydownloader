import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link as LinkIcon, Clipboard, Instagram, Facebook, Linkedin, Twitter, Video, Globe, Zap, ArrowRight, Play } from 'lucide-react';
import Button from '../components/Button';
import { SupportedPlatform } from '../types';

const Home: React.FC = () => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<SupportedPlatform | null>(null);
  const navigate = useNavigate();

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
      setError('');
    } catch (err) {
      console.error('Clipboard access denied', err);
      setError('Please paste manually (Ctrl+V)');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!url.trim()) {
      setError('Please paste a valid video URL');
      return;
    }

    if (!url.startsWith('http')) {
      setError('URL must start with http:// or https://');
      return;
    }

    const params = new URLSearchParams();
    params.append('url', url);
    if (selectedPlatform) {
      params.append('platform', selectedPlatform);
    }
    
    navigate(`/processing?${params.toString()}`);
  };

  const platforms: { id: SupportedPlatform; name: string; icon: any; color: string; bg: string }[] = [
    { id: 'youtube', name: 'YouTube', icon: Video, color: 'text-red-500', bg: 'bg-red-500/10' },
    { id: 'tiktok', name: 'TikTok', icon: Video, color: 'text-pink-500', bg: 'bg-pink-500/10' },
    { id: 'twitter', name: 'Twitter', icon: Twitter, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { id: 'instagram', name: 'Insta', icon: Instagram, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { id: 'facebook', name: 'Facebook', icon: Facebook, color: 'text-blue-600', bg: 'bg-blue-600/10' },
    { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, color: 'text-blue-700', bg: 'bg-blue-700/10' },
    { id: 'reddit', name: 'Reddit', icon: Globe, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { id: 'generic', name: 'Other', icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  ];

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center h-full px-4 py-8 lg:py-16 animate-in fade-in zoom-in duration-500">
      
      {/* Left Column: Hero & Input */}
      <div className="flex flex-col space-y-10 lg:space-y-12">
        <div className="text-center lg:text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface/80 border border-white/5 text-[10px] font-bold tracking-widest text-primary uppercase mb-2 shadow-lg shadow-primary/10">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            V 2.0.0 Online
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
            Rip from
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-gradient">Anywhere.</span>
          </h1>
          <p className="text-text-muted text-base lg:text-lg max-w-[90%] lg:max-w-lg mx-auto lg:mx-0 leading-relaxed font-light">
            The ultimate universal video downloader. 
            <span className="text-white font-medium block mt-2">Supports 100+ sites. 4K Ready. 100% Free.</span>
          </p>
        </div>

        {/* Input Section */}
        <div className="w-full max-w-xl mx-auto lg:mx-0 bg-surface/40 backdrop-blur-xl p-2 rounded-3xl border border-white/10 shadow-2xl shadow-primary/10 hover:shadow-primary/20 transition-all duration-300">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 p-2">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <LinkIcon className="h-5 w-5 text-text-muted group-focus-within:text-primary transition-colors" />
              </div>
              <input
                type="url"
                className="block w-full pl-11 pr-24 py-5 bg-background/50 border border-surface rounded-2xl text-white placeholder-text-muted/50 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-base shadow-inner"
                placeholder="Paste YouTube, TikTok, or X link..."
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setError('');
                }}
              />
              <button
                type="button"
                onClick={handlePaste}
                className="absolute inset-y-0 right-2 my-auto h-9 px-3 flex items-center text-xs font-bold text-white bg-surface hover:bg-surface/80 rounded-xl border border-white/5 transition-all hover:scale-105 active:scale-95"
              >
                <Clipboard className="w-3.5 h-3.5 mr-1.5 text-primary" />
                PASTE
              </button>
            </div>

            {error && (
              <div className="text-red-400 text-sm px-4 flex items-center gap-2 animate-in slide-in-from-top-1 bg-red-500/10 py-2 rounded-lg border border-red-500/20">
                <Zap className="w-4 h-4 fill-current" /> {error}
              </div>
            )}

            <Button type="submit" fullWidth className="mt-1 py-4 text-lg shadow-primary/30 bg-gradient-to-r from-primary to-primary-glow hover:to-primary group relative overflow-hidden">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Initialize Download <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Button>
          </form>
        </div>
      </div>

      {/* Right Column: Platform Grid (Hidden on small mobile if too cluttered, but useful) */}
      <div className="mt-8 lg:mt-0 relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 blur-[60px] rounded-full pointer-events-none" />
        
        <div className="relative bg-surface/10 backdrop-blur-sm border border-white/5 rounded-3xl p-6 lg:p-8">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <Globe className="w-5 h-5 text-accent" />
                <span>Universal Support</span>
            </h3>
            
            <div className="grid grid-cols-4 gap-4">
            {platforms.map((platform, idx) => (
                <button 
                key={platform.id}
                type="button"
                onClick={() => setSelectedPlatform(platform.id === selectedPlatform ? null : platform.id)}
                className={`
                    group flex flex-col items-center gap-3 p-3 rounded-2xl transition-all duration-300
                    ${selectedPlatform === platform.id 
                    ? `${platform.bg} ring-1 ring-white/20 scale-110 shadow-lg` 
                    : 'hover:bg-white/5 hover:scale-105'
                    }
                `}
                >
                <div className={`
                    w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 relative
                    ${selectedPlatform === platform.id ? 'bg-transparent' : 'bg-surface/50 border border-white/5'}
                `}>
                    <platform.icon className={`w-6 h-6 ${platform.color}`} />
                </div>
                <span className="text-[10px] font-medium text-text-muted group-hover:text-white transition-colors">
                    {platform.name}
                </span>
                </button>
            ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
                <div className="flex items-center justify-between text-xs text-text-muted">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span>Servers Operational</span>
                    </div>
                    <div className="flex -space-x-2">
                         {[1,2,3].map(i => (
                             <div key={i} className="w-6 h-6 rounded-full bg-surface border border-background flex items-center justify-center text-[8px] font-bold text-white">
                                 {['MP4', 'MP3', '4K'][i-1]}
                             </div>
                         ))}
                    </div>
                </div>
            </div>
        </div>
      </div>

    </div>
  );
};

export default Home;