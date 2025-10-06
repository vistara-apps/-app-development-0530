import React, { useState } from 'react';
import { X, Copy, Check, Zap, Target, Clock, Users } from 'lucide-react';
import { usePaymentContext } from '../contexts/PaymentContext';

const PlaybookSheet = ({ meme, onClose }) => {
  const [isPurchased, setIsPurchased] = useState(!meme.isPremium);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedItems, setCopiedItems] = useState({});
  const { purchasePlaybook } = usePaymentContext();

  const handlePurchase = async () => {
    try {
      setIsGenerating(true);
      await purchasePlaybook();
      // Simulate AI generation delay
      setTimeout(() => {
        setIsPurchased(true);
        setIsGenerating(false);
      }, 2000);
    } catch (error) {
      setIsGenerating(false);
      alert('Payment failed. Please try again.');
    }
  };

  const handleCopy = async (text, itemId) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedItems({ ...copiedItems, [itemId]: true });
      setTimeout(() => {
        setCopiedItems({ ...copiedItems, [itemId]: false });
      }, 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const mockPlaybook = {
    chain: 'Base',
    dex: 'Uniswap V3',
    liquidity: '$2,000 - $3,500',
    communities: ['r/dogecoin', 'DogeArmy Discord', 'Crypto Twitter'],
    timing: 'Next 4-6 hours (before peak)',
    tactics: [
      'Deploy token contract with meme-themed name',
      'Add initial liquidity on Uniswap V3',
      'Create Twitter thread with viral hooks',
      'Post in relevant Discord communities',
      'Share on Farcaster with engaging frames',
      'Monitor and adjust strategy based on traction'
    ],
    tweetThread: `🚀 $DOGECEO is here! The king returns to reclaim his throne 👑

🐕 Contract: 0x... (Base)
📈 Chart: dexscreener.com/base/...
💧 Liquidity: Locked for 30 days

This isn't just another dog coin - it's a movement. The CEO energy is UNMATCHED.

Who's ready to ride to the moon? 🌙`,
    discordMessage: `🎉 NEW LAUNCH ALERT: $DOGECEO 🎉

The legendary Doge CEO meme is going viral and we just launched the token!

📊 Contract: 0x... (Base)
💎 Initial MC: $50K
🔒 LP Locked for 30 days
📈 Chart: [link]

Early supporters get the best positions. This meme has serious staying power - AI longevity score of 82/100!

LFG! 🚀🚀🚀`
  };

  if (!isPurchased) {
    return (
      <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm">
        <div className="w-full max-w-2xl bg-surface rounded-t-2xl border-t border-border animate-slide-up">
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-text">Unlock Launch Playbook</h3>
              <button
                onClick={onClose}
                className="p-2 text-text-muted hover:text-text rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="text-center space-y-2">
                <div className="text-4xl">{meme.mediaAssets[0]}</div>
                <h4 className="text-lg font-medium text-text">{meme.memeTitle}</h4>
                <p className="text-text-muted">Get your complete launch strategy with AI-powered recommendations</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-4 bg-surface-hover rounded-lg">
                  <Zap className="w-6 h-6 text-accent mx-auto mb-2" />
                  <div className="text-sm text-text-muted">Optimal Chain</div>
                  <div className="font-medium text-text">Base Network</div>
                </div>
                <div className="p-4 bg-surface-hover rounded-lg">
                  <Target className="w-6 h-6 text-success mx-auto mb-2" />
                  <div className="text-sm text-text-muted">DEX Choice</div>
                  <div className="font-medium text-text">Uniswap V3</div>
                </div>
                <div className="p-4 bg-surface-hover rounded-lg">
                  <Clock className="w-6 h-6 text-warning mx-auto mb-2" />
                  <div className="text-sm text-text-muted">Launch Window</div>
                  <div className="font-medium text-text">4-6 hours</div>
                </div>
                <div className="p-4 bg-surface-hover rounded-lg">
                  <Users className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-sm text-text-muted">Communities</div>
                  <div className="font-medium text-text">5+ targeted</div>
                </div>
              </div>

              <button
                onClick={handlePurchase}
                disabled={isGenerating}
                className="w-full py-3 bg-primary hover:bg-primary/90 disabled:bg-primary/50 text-white rounded-lg font-medium transition-colors"
              >
                {isGenerating ? (
                  <span className="flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Generating Playbook...</span>
                  </span>
                ) : (
                  'Unlock Full Playbook ($2)'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-4xl max-h-[90vh] bg-surface rounded-t-2xl border-t border-border animate-slide-up overflow-hidden">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{meme.mediaAssets[0]}</span>
              <div>
                <h3 className="text-xl font-semibold text-text">Launch Playbook</h3>
                <p className="text-text-muted">{meme.memeTitle}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-text-muted hover:text-text rounded-md"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="p-6 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-surface-hover rounded-lg">
                <div className="text-sm text-text-muted">Chain</div>
                <div className="font-medium text-text">{mockPlaybook.chain}</div>
              </div>
              <div className="p-3 bg-surface-hover rounded-lg">
                <div className="text-sm text-text-muted">DEX</div>
                <div className="font-medium text-text">{mockPlaybook.dex}</div>
              </div>
              <div className="p-3 bg-surface-hover rounded-lg">
                <div className="text-sm text-text-muted">Liquidity</div>
                <div className="font-medium text-text">{mockPlaybook.liquidity}</div>
              </div>
              <div className="p-3 bg-surface-hover rounded-lg">
                <div className="text-sm text-text-muted">Timing</div>
                <div className="font-medium text-text">{mockPlaybook.timing}</div>
              </div>
            </div>

            {/* Launch Tactics */}
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-text">Launch Checklist</h4>
              <div className="space-y-2">
                {mockPlaybook.tactics.map((tactic, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-surface-hover rounded-lg">
                    <div className="w-6 h-6 bg-primary/20 text-primary rounded-full flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <span className="text-text">{tactic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Viral Content Templates */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-text">Viral Content Templates</h4>
              
              <div className="space-y-4">
                {/* Twitter Thread */}
                <div className="p-4 bg-surface-hover rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-medium text-text">Twitter Thread</h5>
                    <button
                      onClick={() => handleCopy(mockPlaybook.tweetThread, 'twitter')}
                      className="flex items-center space-x-1 px-3 py-1 bg-primary/20 text-primary rounded-md text-sm hover:bg-primary/30 transition-colors"
                    >
                      {copiedItems.twitter ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedItems.twitter ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="text-sm text-text-muted whitespace-pre-wrap bg-surface rounded-md p-3 overflow-x-auto">
                    {mockPlaybook.tweetThread}
                  </pre>
                </div>

                {/* Discord Message */}
                <div className="p-4 bg-surface-hover rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-medium text-text">Discord Announcement</h5>
                    <button
                      onClick={() => handleCopy(mockPlaybook.discordMessage, 'discord')}
                      className="flex items-center space-x-1 px-3 py-1 bg-primary/20 text-primary rounded-md text-sm hover:bg-primary/30 transition-colors"
                    >
                      {copiedItems.discord ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedItems.discord ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="text-sm text-text-muted whitespace-pre-wrap bg-surface rounded-md p-3 overflow-x-auto">
                    {mockPlaybook.discordMessage}
                  </pre>
                </div>
              </div>
            </div>

            {/* Target Communities */}
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-text">Target Communities</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {mockPlaybook.communities.map((community, index) => (
                  <div key={index} className="p-3 bg-surface-hover rounded-lg text-center">
                    <div className="font-medium text-text">{community}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Share to Farcaster */}
            <button className="w-full py-3 bg-accent hover:bg-accent/90 text-bg rounded-lg font-medium transition-colors">
              Share Playbook to Farcaster
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaybookSheet;