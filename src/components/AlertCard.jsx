import React, { useState } from 'react';
import { TrendingUp, Clock, Users, Bookmark, BookmarkCheck } from 'lucide-react';
import { useMemeContext } from '../contexts/MemeContext';
import LongevityBadge from './LongevityBadge';
import FrameAction from './FrameAction';
import { formatDistanceToNow } from 'date-fns';

const AlertCard = ({ meme, onUnlockPlaybook }) => {
  const { savedAlerts, saveAlert, voteOnMeme, userVotes } = useMemeContext();
  const [isAnimating, setIsAnimating] = useState(false);
  
  const isSaved = savedAlerts.includes(meme.id);
  const userVote = userVotes[meme.id];
  const totalVotes = meme.communityVotes.bullish + meme.communityVotes.bearish;
  const bullishPercentage = totalVotes > 0 ? Math.round((meme.communityVotes.bullish / totalVotes) * 100) : 0;

  const handleSave = () => {
    if (!isSaved) {
      setIsAnimating(true);
      saveAlert(meme.id);
      setTimeout(() => setIsAnimating(false), 300);
    }
  };

  const handleVote = (voteType) => {
    if (!userVote) {
      voteOnMeme(meme.id, voteType);
    }
  };

  const cardClasses = `
    relative overflow-hidden rounded-lg border transition-all duration-300 hover:scale-[1.02]
    ${meme.isPremium 
      ? 'gradient-border shadow-glow' 
      : 'bg-surface border-border shadow-card'
    }
  `;

  return (
    <div className={cardClasses}>
      <div className="p-6 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1 space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">{meme.mediaAssets[0]}</span>
              <h3 className="text-lg font-semibold text-text">{meme.memeTitle}</h3>
              {meme.isPremium && (
                <span className="px-2 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full">
                  Premium
                </span>
              )}
            </div>
            <div className="flex items-center space-x-4 text-sm text-text-muted">
              <span className="flex items-center space-x-1">
                <span>📱</span>
                <span>{meme.originPlatform}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>{formatDistanceToNow(meme.detectedAt)} ago</span>
              </span>
            </div>
          </div>
          
          <button
            onClick={handleSave}
            className={`p-2 rounded-md transition-all ${
              isSaved 
                ? 'text-accent bg-accent/20' 
                : 'text-text-muted hover:text-accent hover:bg-accent/10'
            } ${isAnimating ? 'animate-coin-flip' : ''}`}
          >
            {isSaved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
          </button>
        </div>

        {/* Scores */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-text">Viral Score</span>
            </div>
            <div className="text-2xl font-bold text-accent">{meme.viralScore}</div>
            <div className="text-xs text-text-muted">Velocity: {meme.trendVelocity}</div>
          </div>
          
          <div className="space-y-1">
            <LongevityBadge score={meme.longevityScore} />
            <div className="text-xs text-text-muted">
              Peak in: {meme.peakEstimate}
            </div>
          </div>
        </div>

        {/* Community Sentiment */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-muted flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>Community Sentiment</span>
            </span>
            <span className="text-text">{totalVotes} votes</span>
          </div>
          
          <div className="h-2 bg-border rounded-full overflow-hidden">
            <div 
              className="h-full bg-success rounded-full transition-all duration-500"
              style={{ width: `${bullishPercentage}%` }}
            />
          </div>
          
          <div className="flex justify-between text-xs">
            <span className="text-success">{bullishPercentage}% Bullish</span>
            <span className="text-danger">{100 - bullishPercentage}% Bearish</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-3">
          <FrameAction
            type="vote"
            variant="bullish"
            onClick={() => handleVote('bullish')}
            disabled={!!userVote}
            active={userVote === 'bullish'}
          />
          <FrameAction
            type="vote"
            variant="bearish"
            onClick={() => handleVote('bearish')}
            disabled={!!userVote}
            active={userVote === 'bearish'}
          />
          
          <div className="flex-1" />
          
          <button
            onClick={onUnlockPlaybook}
            className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-md font-medium transition-colors"
          >
            {meme.isPremium ? 'Unlock Playbook ($2)' : 'View Playbook'}
          </button>
        </div>
      </div>

      {/* Status indicator */}
      <div className={`absolute top-0 right-0 w-3 h-3 rounded-bl-lg ${
        meme.status === 'peak' ? 'bg-danger animate-glow' :
        meme.status === 'rising' ? 'bg-warning' : 'bg-success'
      }`} />
    </div>
  );
};

export default AlertCard;