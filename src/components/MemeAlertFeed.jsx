import React, { useState } from 'react';
import { useMemeContext } from '../contexts/MemeContext';
import AlertCard from './AlertCard';
import PlaybookSheet from './PlaybookSheet';

const MemeAlertFeed = () => {
  const { memes } = useMemeContext();
  const [selectedMeme, setSelectedMeme] = useState(null);
  const [showPlaybook, setShowPlaybook] = useState(false);

  const handleUnlockPlaybook = (meme) => {
    setSelectedMeme(meme);
    setShowPlaybook(true);
  };

  const handleClosePlaybook = () => {
    setShowPlaybook(false);
    setSelectedMeme(null);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-text">Live Meme Alerts</h2>
        <p className="text-text-muted">Discover viral trends before they explode</p>
      </div>

      <div className="space-y-4">
        {memes.map((meme) => (
          <AlertCard
            key={meme.id}
            meme={meme}
            onUnlockPlaybook={() => handleUnlockPlaybook(meme)}
          />
        ))}
      </div>

      {showPlaybook && selectedMeme && (
        <PlaybookSheet
          meme={selectedMeme}
          onClose={handleClosePlaybook}
        />
      )}
    </div>
  );
};

export default MemeAlertFeed;