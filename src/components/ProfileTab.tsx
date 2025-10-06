import React from 'react';
import { Star, Trophy, TrendingUp, Target, Calendar } from 'lucide-react';

interface ProfileTabProps {
  userStats: {
    tier: string;
    alertCredits: number;
    reputationScore: number;
    accuracy?: number;
    successfulLaunches?: number;
    totalVotes?: number;
    joinedDate?: string;
  };
}

export function ProfileTab({ userStats }: ProfileTabProps) {
  const badges = [
    { name: 'Early Scout', icon: Target, color: 'text-success', earned: true },
    { name: 'Diamond Hands', icon: Star, color: 'text-primary', earned: true },
    { name: 'Rug Survivor', icon: Trophy, color: 'text-warning', earned: false },
  ];

  const recentActivity = [
    {
      type: 'vote',
      description: 'Voted bullish on "Confused Cat" meme',
      timestamp: '2 hours ago',
      outcome: 'pending'
    },
    {
      type: 'launch',
      description: 'Launched $DOGE2 - reached $50k mcap',
      timestamp: '1 day ago',
      outcome: 'success'
    },
    {
      type: 'purchase',
      description: 'Purchased playbook for "AI Girlfriend"',
      timestamp: '3 days ago',
      outcome: 'success'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="card text-center">
        <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl font-bold text-white">
            {userStats.tier.charAt(0)}
          </span>
        </div>
        <h2 className="text-xl font-bold text-white mb-2">{userStats.tier} Scout</h2>
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Star className="w-5 h-5 text-primary" />
          <span className="text-lg font-semibold text-primary">{userStats.reputationScore} Reputation</span>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{userStats.accuracy || 87}%</div>
            <div className="text-sm text-text-muted">Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{userStats.successfulLaunches || 12}</div>
            <div className="text-sm text-text-muted">Launches</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{userStats.totalVotes || 156}</div>
            <div className="text-sm text-text-muted">Votes</div>
          </div>
        </div>
      </div>

      {/* Current Plan */}
      <div className="card">
        <h3 className="text-lg font-semibold text-white mb-4">Current Plan</h3>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-medium text-white">Free Tier</div>
            <div className="text-sm text-text-muted">3 alerts per day</div>
          </div>
          <div className="text-right">
            <div className="text-primary font-bold">{userStats.alertCredits} credits</div>
            <div className="text-sm text-text-muted">remaining today</div>
          </div>
        </div>
        <button className="btn-primary w-full">
          Upgrade to Pro ($15/month)
        </button>
      </div>

      {/* Badges */}
      <div className="card">
        <h3 className="text-lg font-semibold text-white mb-4">Achievements</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.name}
              className={`p-4 rounded-lg border text-center transition-all ${
                badge.earned
                  ? 'bg-success/10 border-success/30'
                  : 'bg-surface border-border opacity-50'
              }`}
            >
              <badge.icon className={`w-8 h-8 mx-auto mb-2 ${badge.color}`} />
              <div className="font-medium text-white text-sm">{badge.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className={`w-2 h-2 rounded-full mt-2 ${
                activity.outcome === 'success' ? 'bg-success' :
                activity.outcome === 'pending' ? 'bg-warning' : 'bg-danger'
              }`} />
              <div className="flex-1">
                <div className="text-white font-medium">{activity.description}</div>
                <div className="text-sm text-text-muted">{activity.timestamp}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Membership Info */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <Calendar className="w-5 h-5 text-text-muted" />
          <span className="text-text-muted">Member since {userStats.joinedDate || 'December 2024'}</span>
        </div>
        <div className="text-sm text-text-muted">
          🚀 Next milestone: Reach 1000 reputation to unlock Sniper tier
        </div>
      </div>
    </div>
  );
}