import React, { useState } from 'react';
import { X, Copy, Share, CheckCircle, DollarSign, Target, Users, Clock } from 'lucide-react';

interface PlaybookSheetProps {
  alert: any;
  onClose: () => void;
}

export function PlaybookSheet({ alert, onClose }: PlaybookSheetProps) {
  const [activeSection, setActiveSection] = useState('overview');
  const [copiedItems, setCopiedItems] = useState<Set<string>>(new Set());

  const playbook = {
    targetChain: 'Base',
    dexChoice: 'Uniswap V3',
    liquidityRange: '$1,000 - $2,500',
    targetCommunities: ['r/memecoins', 'CT Twitter', 'Farcaster'],
    launchWindow: 'Next 6-12 hours',
    tactics: [
      'Deploy contract with anti-rug tokenomics',
      'Seed initial liquidity on Base/Uniswap',
      'Launch Twitter thread with meme context',
      'Post in targeted subreddits',
      'Create Farcaster frame for easy sharing',
      'Monitor for celebrity endorsements',
      'Scale marketing based on momentum'
    ]
  };

  const templates = {
    twitter: `🚨 NEW MEMECOIN ALERT 🚨

${alert.memeTitle} is trending HARD on ${alert.originPlatform}

🔥 Viral Score: ${alert.viralScore}
⏰ Longevity: ${alert.longevityScore}/100
📈 Status: ${alert.status.toUpperCase()}

Contract: [YOUR_CONTRACT]
Chart: [DEXSCREENER_LINK]

Not financial advice, but this one feels different 👀

#memecoin #crypto #${alert.memeTitle.replace(/\s+/g, '')}`,
    
    discord: `@everyone 

**${alert.memeTitle}** is about to moon! 🚀

Our AI detected this meme crossing viral threshold with ${alert.viralScore} viral score. Historical patterns suggest ${alert.longevityScore}% chance of lasting 2+ weeks.

**Quick Stats:**
• Platform: ${alert.originPlatform}
• Status: ${alert.status}
• Peak estimate: ${alert.peakEstimate}

**Contract:** [YOUR_CONTRACT_HERE]
**Chart:** [CHART_LINK]

LFG! 💎🙌`,

    farcaster: `${alert.memeTitle} is trending with ${alert.viralScore} viral score!

AI longevity: ${alert.longevityScore}/100
Peak estimate: ${alert.peakEstimate}

Contract: [YOUR_CONTRACT]

Powered by @memerocket 🚀`
  };

  const handleCopy = async (content: string, itemId: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedItems(prev => new Set(prev).add(itemId));
      setTimeout(() => {
        setCopiedItems(prev => {
          const newSet = new Set(prev);
          newSet.delete(itemId);
          return newSet;
        });
      }, 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const sections = [
    { id: 'overview', name: 'Overview', icon: Target },
    { id: 'strategy', name: 'Strategy', icon: DollarSign },
    { id: 'communities', name: 'Communities', icon: Users },
    { id: 'templates', name: 'Templates', icon: Share }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm">
      <div className="absolute inset-0 overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 sm:items-center">
          <div className="w-full max-w-4xl bg-surface rounded-lg shadow-glow animate-slide-up">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div>
                <h2 className="text-xl font-bold text-white">{alert.memeTitle} Launch Playbook</h2>
                <p className="text-text-muted">AI-generated strategy for optimal launch</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-surface-hover rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-text-muted" />
              </button>
            </div>

            {/* Navigation */}
            <div className="flex border-b border-border overflow-x-auto">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                    activeSection === section.id
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-text-muted hover:text-text'
                  }`}
                >
                  <section.icon className="w-4 h-4" />
                  <span>{section.name}</span>
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="p-6 max-h-96 overflow-y-auto">
              {activeSection === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-bg rounded-lg p-4">
                      <h3 className="font-semibold text-white mb-3">Meme Analysis</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-text-muted">Viral Score:</span>
                          <span className="text-primary font-medium">{alert.viralScore}/100</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-muted">Longevity:</span>
                          <span className="text-success font-medium">{alert.longevityScore}/100</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-muted">Status:</span>
                          <span className="text-warning font-medium capitalize">{alert.status}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-muted">Peak Window:</span>
                          <span className="text-white font-medium">{alert.peakEstimate}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-bg rounded-lg p-4">
                      <h3 className="font-semibold text-white mb-3">Launch Timing</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-accent" />
                          <span className="text-white">Optimal: {playbook.launchWindow}</span>
                        </div>
                        <div className="text-text-muted">
                          Launch before momentum peaks to maximize early adopter interest and capture viral momentum.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'strategy' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-bg rounded-lg p-4">
                      <h3 className="font-semibold text-white mb-3">Technical Setup</h3>
                      <div className="space-y-3 text-sm">
                        <div>
                          <span className="text-text-muted">Chain:</span>
                          <span className="ml-2 text-white font-medium">{playbook.targetChain}</span>
                        </div>
                        <div>
                          <span className="text-text-muted">DEX:</span>
                          <span className="ml-2 text-white font-medium">{playbook.dexChoice}</span>
                        </div>
                        <div>
                          <span className="text-text-muted">Liquidity:</span>
                          <span className="ml-2 text-white font-medium">{playbook.liquidityRange}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-bg rounded-lg p-4">
                      <h3 className="font-semibold text-white mb-3">Launch Checklist</h3>
                      <div className="space-y-2">
                        {playbook.tactics.slice(0, 4).map((tactic, index) => (
                          <div key={index} className="flex items-start space-x-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                            <span className="text-text-muted">{tactic}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'communities' && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-white">Target Communities</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {playbook.targetCommunities.map((community, index) => (
                      <div key={index} className="bg-bg rounded-lg p-4 text-center">
                        <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                        <div className="font-medium text-white">{community}</div>
                        <div className="text-sm text-text-muted mt-1">High engagement</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'templates' && (
                <div className="space-y-6">
                  {Object.entries(templates).map(([platform, content]) => (
                    <div key={platform} className="bg-bg rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-white capitalize">{platform} Template</h3>
                        <button
                          onClick={() => handleCopy(content, platform)}
                          className="flex items-center space-x-2 text-sm text-primary hover:text-primary/80 transition-colors"
                        >
                          {copiedItems.has(platform) ? (
                            <>
                              <CheckCircle className="w-4 h-4" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="text-sm text-text-muted whitespace-pre-wrap font-mono bg-surface rounded p-3 border border-border">
                        {content}
                      </pre>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t border-border">
              <div className="text-sm text-text-muted">
                Playbook generated with AI • Update contract addresses before use
              </div>
              <div className="flex space-x-3">
                <button className="btn-secondary">
                  Share to Farcaster
                </button>
                <button className="btn-primary">
                  Generate Content ($1)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}