import React from 'react';
import { ThumbsUp, ThumbsDown, MessageCircle, TrendingUp } from 'lucide-react';
import { LongevityBadge } from './LongevityBadge';

interface CommunityTabProps {
  alerts: any[];
  onVote: (alertId: string, voteType: 'bullish' | 'bearish') => void;
}

export function CommunityTab({ alerts, onVote }: CommunityTabProps) {
  // Filter to show alerts with community voting
  const communityAlerts = alerts.filter(alert => alert.communityVotes || alert.voteCount > 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Community Intelligence</h2>
        <p className="text-text-muted">Vote on meme potential and see what the community thinks</p>
      </div>

      {/* Leaderboard Preview */}
      <div className="card">
        <h3 className="text-lg font-semibold text-white mb-4">🏆 Top Scouts This Week</h3>
        <div className="space-y-3">
          {[
            { rank: 1, name: 'CryptoScout.eth', score: 850, accuracy: 92 },
            { rank: 2, name: 'MemeHunter', score: 740, accuracy: 89 },
            { rank: 3, name: 'ViraLauncher', score: 680, accuracy: 85 }
          ].map((scout) => (
            <div key={scout.rank} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-sm font-bold">
                  {scout.rank}
                </div>
                <div>
                  <div className="font-medium text-white">{scout.name}</div>
                  <div className="text-sm text-text-muted">{scout.accuracy}% accuracy</div>
                </div>
              </div>
              <div className="text-primary font-bold">{scout.score} pts</div>
            </div>
          ))}
        </div>
      </div>

      {/* Community Votes */}
      <div className="space-y-4">
        {communityAlerts.map((alert) => (
          <div key={alert.id} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-1">{alert.memeTitle}</h3>
                <div className="flex items-center space-x-4 text-sm text-text-muted">
                  <span>{alert.originPlatform}</span>
                  <span>{alert.detectedAt}</span>
                </div>
              </div>
              <LongevityBadge score={alert.longevityScore} />
            </div>

            {/* Vote Summary */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-success/10 border border-success/30 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <ThumbsUp className="w-4 h-4 text-success" />
                  <span className="text-sm font-medium text-success">Bullish</span>
                </div>
                <div className="text-xl font-bold text-success">{alert.bullishVotes || 0}</div>
              </div>
              <div className="bg-danger/10 border border-danger/30 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <ThumbsDown className="w-4 h-4 text-danger" />
                  <span className="text-sm font-medium text-danger">Bearish</span>
                </div>
                <div className="text-xl font-bold text-danger">{alert.bearishVotes || 0}</div>
              </div>
            </div>

            {/* Vote Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={() => onVote(alert.id, 'bullish')}
                className="flex-1 flex items-center justify-center space-x-2 py-3 bg-success/20 border border-success/30 rounded-lg text-success font-medium hover:bg-success/30 transition-colors"
              >
                <ThumbsUp className="w-4 h-4" />
                <span>Bullish</span>
              </button>
              <button
                onClick={() => onVote(alert.id, 'bearish')}
                className="flex-1 flex items-center justify-center space-x-2 py-3 bg-danger/20 border border-danger/30 rounded-lg text-danger font-medium hover:bg-danger/30 transition-colors"
              >
                <ThumbsDown className="w-4 h-4" />
                <span>Bearish</span>
              </button>
            </div>

            {/* Comments Preview */}
            {alert.recentComments && alert.recentComments.length > 0 && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center space-x-2 mb-3">
                  <MessageCircle className="w-4 h-4 text-text-muted" />
                  <span className="text-sm font-medium text-text-muted">Community Notes</span>
                </div>
                <div className="space-y-2">
                  {alert.recentComments.slice(0, 2).map((comment: any, index: number) => (
                    <div key={index} className="text-sm text-text-muted bg-bg rounded-lg p-3">
                      <span className="font-medium text-white">{comment.author}:</span> {comment.text}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {communityAlerts.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-text-muted" />
          </div>
          <h3 className="text-lg font-medium text-text-muted mb-2">No community votes yet</h3>
          <p className="text-text-muted">Be the first to vote on emerging meme trends!</p>
        </div>
      )}
    </div>
  );
}