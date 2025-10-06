import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useMemeContext } from '../contexts/MemeContext';

const Header = () => {
  const { alertCredits, reputationScore } = useMemeContext();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-lg border-b border-border">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <h1 className="text-xl font-bold text-primary">🚀 MemeRocket</h1>
            <div className="hidden sm:flex items-center space-x-4 text-sm">
              <span className="text-text-muted">Credits: <span className="text-accent font-medium">{alertCredits}</span></span>
              <span className="text-text-muted">Rep: <span className="text-success font-medium">{reputationScore}</span></span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;