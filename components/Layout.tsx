import React from 'react';
import { ShieldCheck, Menu, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-background text-text-main flex flex-col font-sans selection:bg-primary-glow selection:text-white relative overflow-x-hidden">
      
      {/* Background Effects */}
      <div className="fixed inset-0 bg-grid-pattern opacity-[0.15] pointer-events-none z-0" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary-dim/20 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-accent/10 blur-[100px] rounded-full pointer-events-none z-0" />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-surface/50 bg-background/70 backdrop-blur-xl transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group relative z-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-glow to-primary-dim flex items-center justify-center text-white font-bold shadow-lg shadow-primary-dim/30 group-hover:scale-105 transition-transform border border-white/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <Zap className="w-5 h-5 fill-current relative z-10" />
            </div>
            <span className="font-bold text-2xl tracking-tighter text-white group-hover:text-primary-glow transition-colors">CyDownloader</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
             <a href="#" className="text-sm font-medium text-text-muted hover:text-white transition-colors">Features</a>
             <a href="#" className="text-sm font-medium text-text-muted hover:text-white transition-colors">Supported Sites</a>
             <a href="#" className="text-sm font-medium text-text-muted hover:text-white transition-colors">FAQ</a>
          </nav>

          <button className="p-2 hover:bg-surface rounded-full transition-colors group md:hidden">
            <Menu className="w-6 h-6 text-text-muted group-hover:text-white transition-colors" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col w-full max-w-5xl mx-auto relative z-10 px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-10 border-t border-surface/50 bg-background/50 backdrop-blur-sm mt-auto relative z-10">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-text-muted opacity-60 hover:opacity-100 transition-opacity">
                <ShieldCheck className="w-3 h-3" />
                <span>Anonymous & Encrypted</span>
            </div>
            <div className="flex gap-6 text-xs text-text-muted">
                <a href="#" className="hover:text-primary transition-colors">Terms</a>
                <a href="#" className="hover:text-primary transition-colors">Privacy</a>
                <a href="#" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
          <p className="text-center md:text-left text-xs text-text-muted/40">
            © 2026 CyDownloader Tools. Use responsibly.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;