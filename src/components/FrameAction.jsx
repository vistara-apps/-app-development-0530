import React from 'react';
import { ThumbsUp, ThumbsDown, Share2, Bookmark } from 'lucide-react';

const FrameAction = ({ type, variant, onClick, disabled, active, children }) => {
  const getIcon = () => {
    if (type === 'vote') {
      return variant === 'bullish' ? <ThumbsUp className="w-4 h-4" /> : <ThumbsDown className="w-4 h-4" />;
    }
    if (type === 'share') return <Share2 className="w-4 h-4" />;
    if (type === 'save') return <Bookmark className="w-4 h-4" />;
    return null;
  };

  const getColors = () => {
    if (disabled && active) {
      if (variant === 'bullish') return 'bg-success/20 text-success border-success/30';
      if (variant === 'bearish') return 'bg-danger/20 text-danger border-danger/30';
    }
    
    if (disabled) return 'bg-border/50 text-text-muted border-border cursor-not-allowed';
    
    if (variant === 'bullish') return 'bg-surface hover:bg-success/20 text-text hover:text-success border-border hover:border-success/30';
    if (variant === 'bearish') return 'bg-surface hover:bg-danger/20 text-text hover:text-danger border-border hover:border-danger/30';
    
    return 'bg-surface hover:bg-surface-hover text-text border-border';
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`p-2 rounded-md border transition-all ${getColors()}`}
    >
      {getIcon()}
      {children}
    </button>
  );
};

export default FrameAction;