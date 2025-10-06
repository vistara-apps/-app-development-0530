import React from 'react';
import { X, Zap, TrendingUp, Bell, Trophy } from 'lucide-react';

interface NotificationBannerProps {
  notification: {
    id: string;
    type: 'alert' | 'peak' | 'ritual' | 'community' | 'milestone';
    message: string;
    timestamp: string;
    urgent?: boolean;
  };
  onDismiss: (id: string) => void;
}

export function NotificationBanner({ notification, onDismiss }: NotificationBannerProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'alert': return Zap;
      case 'peak': return TrendingUp;
      case 'ritual': return Bell;
      case 'community': return Trophy;
      case 'milestone': return Trophy;
      default: return Bell;
    }
  };

  const getColors = (type: string, urgent: boolean) => {
    if (urgent) {
      return 'bg-primary/20 border-primary/50 text-primary glow-pulse';
    }
    
    switch (type) {
      case 'alert': return 'bg-accent/20 border-accent/50 text-accent';
      case 'peak': return 'bg-warning/20 border-warning/50 text-warning';
      case 'community': return 'bg-success/20 border-success/50 text-success';
      case 'milestone': return 'bg-primary/20 border-primary/50 text-primary';
      default: return 'bg-surface border-border text-text';
    }
  };

  const Icon = getIcon(notification.type);
  const colorClasses = getColors(notification.type, notification.urgent || false);

  return (
    <div className={`fixed top-4 left-4 right-4 z-50 max-w-md mx-auto animate-slide-up`}>
      <div className={`border rounded-lg p-4 ${colorClasses} backdrop-blur-lg`}>
        <div className="flex items-start space-x-3">
          <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium">{notification.message}</p>
            <p className="text-xs opacity-75 mt-1">{notification.timestamp}</p>
          </div>
          <button
            onClick={() => onDismiss(notification.id)}
            className="p-1 hover:bg-black/20 rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}