import React from 'react';
import { Clock } from 'lucide-react';

const LongevityBadge = ({ score }) => {
  const getVariant = () => {
    if (score >= 75) return 'high';
    if (score >= 50) return 'medium';
    return 'low';
  };

  const variant = getVariant();
  
  const variantStyles = {
    high: 'text-success bg-success/20 animate-glow',
    medium: 'text-warning bg-warning/20',
    low: 'text-danger bg-danger/20'
  };

  return (
    <div className="space-y-1">
      <div className="flex items-center space-x-2">
        <Clock className="w-4 h-4 text-text-muted" />
        <span className="text-sm font-medium text-text">Longevity</span>
      </div>
      <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${variantStyles[variant]}`}>
        {score}/100
      </div>
    </div>
  );
};

export default LongevityBadge;