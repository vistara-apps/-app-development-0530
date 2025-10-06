import React, { useState, useEffect } from 'react';
import { X, Bell, Zap } from 'lucide-react';

const NotificationBanner = ({ notification, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onDismiss, 300);
    }, 5000);

    return () => clearTimeout(timer);
  }, [onDismiss]);

  if (!isVisible) return null;

  const getIcon = () => {
    switch (notification.type) {
      case 'urgent':
        return <Zap className="w-5 h-5 text-danger" />;
      case 'ritual':
        return <span className="text-xl">☀️</span>;
      default:
        return <Bell className="w-5 h-5 text-primary" />;
    }
  };

  const getBorderStyle = () => {
    switch (notification.type) {
      case 'urgent':
        return 'border-danger shadow-glow animate-glow';
      case 'ritual':
        return 'border-accent shadow-card';
      default:
        return 'border-primary shadow-card';
    }
  };

  return (
    <div className={`mx-4 mt-20 mb-4 p-4 bg-surface rounded-lg border transition-all duration-300 ${getBorderStyle()}`}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-0.5">
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-text">{notification.message}</p>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="flex-shrink-0 p-1 text-text-muted hover:text-text rounded-md"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default NotificationBanner;