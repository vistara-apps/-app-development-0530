import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface LongevityBadgeProps {
  score: number;
  showIcon?: boolean;
}

export function LongevityBadge({ score, showIcon = true }: LongevityBadgeProps) {
  const getVariant = (score: number) => {
    if (score >= 80) return 'high';
    if (score >= 60) return 'medium';
    return 'low';
  };

  const getIcon = (score: number) => {
    if (score >= 80) return TrendingUp;
    if (score >= 60) return Minus;
    return TrendingDown;
  };

  const variant = getVariant(score);
  const Icon = getIcon(score);

  const variantClasses = {
    high: 'badge-success glow-pulse',
    medium: 'badge-warning',
    low: 'badge-danger'
  };

  return (
    <div className={`${variantClasses[variant]} flex items-center space-x-1`}>
      {showIcon && <Icon className="w-3 h-3" />}
      <span className="font-bold">{score}</span>
      <span className="text-xs opacity-75">longevity</span>
    </div>
  );
}