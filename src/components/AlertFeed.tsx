import React, { useState } from 'react';
import { Search, Filter, Zap } from 'lucide-react';
import { AlertCard } from './AlertCard';

interface AlertFeedProps {
  alerts: any[];
  onAlertSelect: (alert: any) => void;
  onPurchasePlaybook: (alertId: string) => void;
}

export function AlertFeed({ alerts, onAlertSelect, onPurchasePlaybook }: AlertFeedProps) {
  const [filter, setFilter] = useState<'all' | 'premium' | 'free'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'longevity' | 'viral'>('newest');

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'premium') return alert.isPremium || alert.longevityScore > 80;
    if (filter === 'free') return !alert.isPremium && alert.longevityScore <= 80;
    return true;
  });

  const sortedAlerts = [...filteredAlerts].sort((a, b) => {
    switch (sortBy) {
      case 'longevity':
        return b.longevityScore - a.longevityScore;
      case 'viral':
        return b.viralScore - a.viralScore;
      default:
        return new Date(b.detectedAt).getTime() - new Date(a.detectedAt).getTime();
    }
  });

  return (
    <div className="space-y-6">
      {/* Power Hour Banner */}
      <div className="card bg-gradient-to-r from-primary/20 to-accent/20 border-primary/30">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">🌅 Meme Power Hour</h2>
            <p className="text-text-muted">Daily curated alerts • Next session: 9:00 AM EST</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="flex space-x-2">
          {(['all', 'premium', 'free'] as const).map((filterOption) => (
            <button
              key={filterOption}
              onClick={() => setFilter(filterOption)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                filter === filterOption
                  ? 'bg-primary text-white'
                  : 'bg-surface border border-border text-text-muted hover:text-text'
              }`}
            >
              {filterOption}
            </button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="bg-surface border border-border rounded-lg px-4 py-2 text-text"
        >
          <option value="newest">Newest First</option>
          <option value="longevity">Highest Longevity</option>
          <option value="viral">Most Viral</option>
        </select>
      </div>

      {/* Alert Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sortedAlerts.map((alert) => (
          <AlertCard
            key={alert.id}
            alert={alert}
            onSelect={onAlertSelect}
            onPurchase={onPurchasePlaybook}
          />
        ))}
      </div>

      {sortedAlerts.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-text-muted" />
          </div>
          <h3 className="text-lg font-medium text-text-muted mb-2">No alerts found</h3>
          <p className="text-text-muted">Try adjusting your filters or check back later for new meme trends.</p>
        </div>
      )}
    </div>
  );
}