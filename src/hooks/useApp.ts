import { useState, useEffect } from 'react';
import { usePaymentContext } from './usePaymentContext';

// Mock data for demo
const mockAlerts = [
  {
    id: '1',
    memeTitle: 'Confused Cat with Hat',
    originPlatform: 'Twitter',
    detectedAt: '2 hours ago',
    viralScore: 89,
    longevityScore: 85,
    confidenceInterval: '75-95%',
    trendVelocity: 1200,
    peakEstimate: 'Next 6-12 hours',
    sourceUrls: ['https://twitter.com/example'],
    status: 'rising' as const,
    isPremium: true,
    bullishVotes: 127,
    bearishVotes: 23,
    recentComments: [
      { author: 'CryptoScout.eth', text: 'This one has legs, saw similar pattern with DOGE' },
      { author: 'MemeHunter', text: 'Already spreading to TikTok, early stage' }
    ]
  },
  {
    id: '2',
    memeTitle: 'AI Girlfriend Breakup',
    originPlatform: 'TikTok',
    detectedAt: '4 hours ago',
    viralScore: 76,
    longevityScore: 92,
    confidenceInterval: '85-98%',
    trendVelocity: 950,
    peakEstimate: 'Next 12-24 hours',
    sourceUrls: ['https://tiktok.com/example'],
    status: 'rising' as const,
    isPremium: true,
    bullishVotes: 89,
    bearishVotes: 34,
    recentComments: [
      { author: 'ViraLauncher', text: 'Cross-platform momentum building fast' }
    ]
  },
  {
    id: '3',
    memeTitle: 'Dancing Skeleton CEO',
    originPlatform: 'Reddit',
    detectedAt: '6 hours ago',
    viralScore: 45,
    longevityScore: 34,
    confidenceInterval: '20-50%',
    trendVelocity: 300,
    peakEstimate: 'Already peaked',
    sourceUrls: ['https://reddit.com/example'],
    status: 'declining' as const,
    isPremium: false,
    bullishVotes: 12,
    bearishVotes: 67
  }
];

const mockNotifications = [
  {
    id: '1',
    type: 'alert' as const,
    message: '🚀 NEW ALERT: Confused Cat trending. Longevity: 85. Tap to unlock playbook.',
    timestamp: '2 minutes ago',
    urgent: true
  }
];

export function useApp() {
  const [alerts] = useState(mockAlerts);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [userStats] = useState({
    tier: 'Scout',
    alertCredits: 2,
    reputationScore: 350,
    accuracy: 87,
    successfulLaunches: 12,
    totalVotes: 156,
    joinedDate: 'December 2024'
  });

  const { createSession } = usePaymentContext();

  const purchasePlaybook = async (alertId: string) => {
    try {
      await createSession('$2.00');
      console.log('Playbook purchased for alert:', alertId);
      // In real app, this would unlock the playbook
    } catch (error) {
      console.error('Payment failed:', error);
      throw error;
    }
  };

  const voteOnMeme = async (alertId: string, voteType: 'bullish' | 'bearish') => {
    console.log('Vote recorded:', { alertId, voteType });
    // In real app, this would update the backend
  };

  const dismissNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  // Auto-dismiss notifications after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setNotifications([]);
    }, 5000);

    return () => clearTimeout(timer);
  }, [notifications]);

  return {
    alerts,
    notifications,
    userStats,
    purchasePlaybook,
    voteOnMeme,
    dismissNotification
  };
}