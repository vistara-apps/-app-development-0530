import React from 'react';
import { TrendingUp, Clock, Users, ExternalLink } from 'lucide-react';
import { LongevityBadge } from './LongevityBadge';

interface AlertCardProps {
  alert: {
    id: string;
    memeTitle: string;
    originPlatform: string;
    detectedAt: string;
    viralScore: number;
    longevityScore: number;
    confidenceInterval: string;
    trendVelocity: number;
    peakEstimate: string;
    sourceUrls: string[];
    status: 'rising' | 'peak' | 'declining';
    isPremium?: boolean;
  };
  onSelect: (alert: any) => void;
  onPurchase?: (alertId: string) => void;
}

export function AlertCard({ alert, onSelect, onPurchase }: AlertCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'rising': return 'text-success';
      case 'peak': return 'text-warning';
      case 'declining': return 'text-danger';
      default: return 'text-text-muted';
    }
  };

  const isPremium = alert.isPremium || alert.longevityScore > 80;

  return (
    <div className={`card hover:shadow-glow transition-all duration-300 cursor-pointer ${
      isPremium ? 'border-primary/50 bg-gradient-to-br from-surface to-surface/50' : ''
    }`}>
      {/* Premium Badge */}
      {isPremium && (
        <div className="absolute -top-2 -right-2">
          <div className="bg-primary text-white text-xs px-2 py-1 rounded-full font-bold animate-glow">
            PREMIUM
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-1">{alert.memeTitle}</h3>
          <div className="flex items-center space-x-3 text-sm text-text-muted">
            <span className="flex items-center space-x-1">
              <ExternalLink className="w-3 h-3" />
              <span>{alert.originPlatform}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{alert.detectedAt}</span>
            </span>
          </div>
        </div>
        <LongevityBadge score={alert.longevityScore} />
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-bg rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Viral Score</span>
          </div>
          <div className="text-xl font-bold text-primary">{alert.viralScore}</div>
        </div>
        <div className="bg-bg rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Users className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">Status</span>
          </div>
          <div className={`text-xl font-bold capitalize ${getStatusColor(alert.status)}`}>
            {alert.status}
          </div>
        </div>
      </div>

      {/* Peak Estimate */}
      <div className="mb-4 p-3 bg-warning/10 border border-warning/30 rounded-lg">
        <div className="text-sm font-medium text-warning mb-1">Peak Estimate</div>
        <div className="text-sm text-text-muted">{alert.peakEstimate}</div>
      </div>

      {/* Actions */}
      <div className="flex space-x-3">
        <button
          onClick={() => onSelect(alert)}
          className="btn-secondary flex-1"
        >
          View Details
        </button>
        {isPremium && onPurchase && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPurchase(alert.id);
            }}
            className="btn-primary"
          >
            Unlock Playbook ($2)
          </button>
        )}
      </div>
    </div>
  );
}