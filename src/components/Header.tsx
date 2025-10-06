import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Rocket, Zap, Star } from 'lucide-react';

interface HeaderProps {
  userStats: {
    tier: string;
    alertCredits: number;
    reputationScore: number;
  };
}

export function Header({ userStats }: HeaderProps) {
  return (
    <header className="bg-surface border-b border-border sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">MemeRocket</h1>
              <p className="text-sm text-text-muted">Viral trend intelligence</p>
            </div>
          </div>

          {/* User Stats */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium">{userStats.alertCredits} credits</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-success" />
              <span className="text-sm font-medium">{userStats.reputationScore} rep</span>
            </div>
            <div className="badge badge-success">
              {userStats.tier}
            </div>
          </div>

          {/* Connect Button */}
          <ConnectButton />
        </div>

        {/* Mobile Stats */}
        <div className="md:hidden mt-4 flex items-center justify-center space-x-6">
          <div className="flex items-center space-x-2">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">{userStats.alertCredits} credits</span>
          </div>
          <div className="flex items-center space-x-2">
            <Star className="w-4 h-4 text-success" />
            <span className="text-sm font-medium">{userStats.reputationScore} rep</span>
          </div>
          <div className="badge badge-success">
            {userStats.tier}
          </div>
        </div>
      </div>
    </header>
  );
}