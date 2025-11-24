import React from 'react';
import { ScanSearch, Terminal } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="py-8 mb-8 border-b border-brand-border">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-brand-accent text-brand-dark p-2 rounded-sm">
            <ScanSearch size={24} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-sans tracking-tight text-white leading-none">
              X-RAY<span className="text-brand-accent">.</span>ANALYST
            </h1>
            <p className="text-brand-muted font-mono text-xs tracking-wider mt-1">
              SEMANTIC CONTENT DECODER // V2.5
            </p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-2 text-brand-muted text-xs font-mono border border-brand-border px-3 py-1.5 rounded-full">
          <Terminal size={14} />
          <span>POWERED BY GEMINI FLASH</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
