import React from 'react';
import { useMemeContext } from '../contexts/MemeContext';
import { usePaymentContext } from '../contexts/PaymentContext';
import { Star, Award, TrendingUp, CreditCard } from 'lucide-react';
import { useAccount } from 'wagmi';

const ProfileTab = () => {
  const { alertCredits, reputationScore, savedAlerts } = useMemeContext();
  const { upgradeToPro } = usePaymentContext();
  const { address } = useAccount();

  const getReputationTier = (score) => {
    if (score >= 500) return { name: 'Rocket Launcher', icon: '🚀', color: 'text-accent' };
    if (score >= 100) return { name: 'Sniper', icon: '🎯', color: 'text-warning' };
    return { name: 'Scout', icon: '🔍', color: 'text-success' };
  };

  const tier = getReputationTier(reputationScore);

  const handleUpgrade = async () => {
    try {
      await upgradeToPro();
      alert('Successfully upgraded to Pro! You now have unlimited alerts.');
    } catch (error) {
      alert('Upgrade failed. Please try again.');
    }
  };

  const badges = [
    { name: 'Early Scout', icon: '🌟', unlocked: reputationScore >= 50 },
    { name: 'Community Favorite', icon: '❤️', unlocked: reputationScore >= 100 },
    { name: 'Diamond Hands', icon: '💎', unlocked: reputationScore >= 200 },
    { name: 'Trend Spotter', icon: '👁️', unlocked: reputationScore >= 300 },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-text">Scout Profile</h2>
        <p className="text-text-muted">Track your meme intelligence reputation</p>
      </div>

      {/* Profile Card */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
            <span className="text-2xl">{tier.icon}</span>
          </div>
          
          <div>
            <h3 className={`text-xl font-semibold ${tier.color}`}>{tier.name}</h3>
            <p className="text-text-muted text-sm">{address?.slice(0, 6)}...{address?.slice(-4)}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="space-y-1">
              <div className="text-2xl font-bold text-accent">{alertCredits}</div>
              <div className="text-xs text-text-muted">Alert Credits</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-success">{reputationScore}</div>
              <div className="text-xs text-text-muted">Reputation</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-warning">{savedAlerts.length}</div>
              <div className="text-xs text-text-muted">Saved Alerts</div>
            </div>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text flex items-center space-x-2">
          <Award className="w-5 h-5" />
          <span>Achievement Badges</span>
        </h3>
        
        <div className="grid grid-cols-2 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.name}
              className={`p-4 rounded-lg border text-center transition-all ${
                badge.unlocked
                  ? 'bg-surface-hover border-border'
                  : 'bg-surface/50 border-border/50 opacity-50'
              }`}
            >
              <div className="text-2xl mb-2">{badge.icon}</div>
              <div className="text-sm font-medium text-text">{badge.name}</div>
              {!badge.unlocked && (
                <div className="text-xs text-text-muted mt-1">Locked</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Stats & Performance */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-text mb-4 flex items-center space-x-2">
          <TrendingUp className="w-5 h-5" />
          <span>Performance Stats</span>
        </h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-text-muted">Prediction Accuracy</span>
            <span className="text-success font-medium">85%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-muted">Successful Launches</span>
            <span className="text-accent font-medium">3</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-muted">Community Votes</span>
            <span className="text-warning font-medium">47</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-muted">Total Earnings</span>
            <span className="text-text font-medium">$2,450</span>
          </div>
        </div>
      </div>

      {/* Upgrade to Pro */}
      <div className="bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg border border-primary/30 p-6">
        <div className="text-center space-y-4">
          <CreditCard className="w-8 h-8 text-primary mx-auto" />
          <div>
            <h3 className="text-lg font-semibold text-text">Upgrade to Pro</h3>
            <p className="text-text-muted text-sm">Unlimited alerts + API access + exclusive features</p>
          </div>
          
          <div className="space-y-2">
            <div className="text-sm text-text-muted">Pro features:</div>
            <ul className="text-xs text-text-muted space-y-1">
              <li>• Unlimited premium alerts</li>
              <li>• Early access (2 hours before public)</li>
              <li>• API access for automation</li>
              <li>• Priority customer support</li>
            </ul>
          </div>

          <button
            onClick={handleUpgrade}
            className="w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-colors"
          >
            Upgrade to Pro ($15/month)
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileTab;