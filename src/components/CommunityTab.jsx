import React from 'react';
import { useMemeContext } from '../contexts/MemeContext';
import AlertCard from './AlertCard';
import { Trophy, TrendingUp } from 'lucide-react';

const CommunityTab = () => {
  const { memes } = useMemeContext();

  // Sort memes by community sentiment (bullish votes)
  const communityPicks = [...memes].sort((a, b) => {
    const aRatio = a.communityVotes.bullish / (a.communityVotes.bullish + a.communityVotes.bearish);
    const bRatio = b.communityVotes.bullish / (b.communityVotes.bullish + b.communityVotes.bearish);
    return bRatio - aRatio;
  });

  const topScouts = [
    { fid: '12345', username: 'memescout.eth', reputation: 1250, accuracy: 87 },
    { fid: '67890', username: 'cryptodegen', reputation: 980, accuracy: 82 },
    { fid: '54321', username: 'alphahunter', reputation: 750, accuracy: 79 },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-text">Community Intelligence</h2>
        <p className="text-text-muted">Collective wisdom of meme scouts</p>
      </div>

      {/* Weekly Leaderboard */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Trophy className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-text">Top Scouts This Week</h3>
        </div>
        
        <div className="space-y-3">
          {topScouts.map((scout, index) => (
            <div key={scout.fid} className="flex items-center justify-between p-3 bg-surface-hover rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  index === 0 ? 'bg-accent text-bg' :
                  index === 1 ? 'bg-text-muted text-bg' :
                  'bg-warning/20 text-warning'
                }`}>
                  {index + 1}
                </div>
                <div>
                  <div className="font-medium text-text">{scout.username}</div>
                  <div className="text-xs text-text-muted">FID: {scout.fid}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-text">{scout.reputation} Rep</div>
                <div className="text-xs text-success">{scout.accuracy}% Accuracy</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Community Picks */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-success" />
          <h3 className="text-lg font-semibold text-text">Community Picks</h3>
          <span className="text-sm text-text-muted">Highest bullish sentiment</span>
        </div>
        
        {communityPicks.map((meme) => (
          <AlertCard key={meme.id} meme={meme} onUnlockPlaybook={() => {}} />
        ))}
      </div>
    </div>
  );
};

export default CommunityTab;