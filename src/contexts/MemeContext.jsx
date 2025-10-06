import React, { createContext, useContext, useState, useEffect } from 'react';

const MemeContext = createContext();

export const useMemeContext = () => {
  const context = useContext(MemeContext);
  if (!context) {
    throw new Error('useMemeContext must be used within a MemeProvider');
  }
  return context;
};

// Mock meme data for demonstration
const generateMockMemes = () => [
  {
    id: '1',
    memeTitle: 'Doge CEO Returns',
    originPlatform: 'Twitter',
    detectedAt: Date.now() - 2 * 60 * 60 * 1000, // 2 hours ago
    viralScore: 85,
    longevityScore: 82,
    confidenceInterval: [75, 89],
    trendVelocity: 'High',
    peakEstimate: '6-12 hours',
    sourceUrls: ['https://twitter.com/elonmusk/status/123'],
    mediaAssets: ['🐕'],
    status: 'rising',
    isPremium: true,
    communityVotes: { bullish: 156, bearish: 23 }
  },
  {
    id: '2',
    memeTitle: 'Crying Cat Salute',
    originPlatform: 'TikTok',
    detectedAt: Date.now() - 4 * 60 * 60 * 1000, // 4 hours ago
    viralScore: 72,
    longevityScore: 65,
    confidenceInterval: [58, 72],
    trendVelocity: 'Medium',
    peakEstimate: '12-24 hours',
    sourceUrls: ['https://tiktok.com/@user/video/123'],
    mediaAssets: ['😿'],
    status: 'rising',
    isPremium: false,
    communityVotes: { bullish: 89, bearish: 45 }
  },
  {
    id: '3',
    memeTitle: 'Wojak Vacation',
    originPlatform: 'Reddit',
    detectedAt: Date.now() - 1 * 60 * 60 * 1000, // 1 hour ago
    viralScore: 91,
    longevityScore: 78,
    confidenceInterval: [72, 84],
    trendVelocity: 'Very High',
    peakEstimate: '3-6 hours',
    sourceUrls: ['https://reddit.com/r/memes/123'],
    mediaAssets: ['🧑‍💼'],
    status: 'peak',
    isPremium: true,
    communityVotes: { bullish: 234, bearish: 12 }
  }
];

export const MemeProvider = ({ children }) => {
  const [memes, setMemes] = useState([]);
  const [savedAlerts, setSavedAlerts] = useState([]);
  const [userVotes, setUserVotes] = useState({});
  const [alertCredits, setAlertCredits] = useState(3);
  const [reputationScore, setReputationScore] = useState(0);

  useEffect(() => {
    // Initialize with mock data
    setMemes(generateMockMemes());
  }, []);

  const saveAlert = (memeId) => {
    setSavedAlerts(prev => [...prev, memeId]);
  };

  const voteOnMeme = (memeId, voteType) => {
    setUserVotes(prev => ({ ...prev, [memeId]: voteType }));
    setReputationScore(prev => prev + 5);
    
    setMemes(prev => prev.map(meme => {
      if (meme.id === memeId) {
        return {
          ...meme,
          communityVotes: {
            ...meme.communityVotes,
            [voteType]: meme.communityVotes[voteType] + 1
          }
        };
      }
      return meme;
    }));
  };

  const useAlertCredit = () => {
    if (alertCredits > 0) {
      setAlertCredits(prev => prev - 1);
      return true;
    }
    return false;
  };

  const addReputationPoints = (points) => {
    setReputationScore(prev => prev + points);
  };

  const value = {
    memes,
    savedAlerts,
    userVotes,
    alertCredits,
    reputationScore,
    saveAlert,
    voteOnMeme,
    useAlertCredit,
    addReputationPoints
  };

  return (
    <MemeContext.Provider value={value}>
      {children}
    </MemeContext.Provider>
  );
};